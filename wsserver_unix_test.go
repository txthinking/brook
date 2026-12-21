// Copyright (c) 2016-present Cloud <cloud@txthinking.com>
//
// This program is free software; you can redistribute it and/or
// modify it under the terms of version 3 of the GNU General Public
// License as published by the Free Software Foundation.
//
// This program is distributed in the hope that it will be useful, but
// WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU
// General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.

package brook

import (
	"context"
	"errors"
	"io"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"testing"
	"time"
)

func TestWSServerListenUnix(t *testing.T) {
	dir, err := os.MkdirTemp("", "brook-unix-")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { os.RemoveAll(dir) })
	sock := filepath.Join(dir, "brook.sock")
	// A stale socket file left by a previous run must be replaced
	if err := os.WriteFile(sock, nil, 0600); err != nil {
		t.Fatal(err)
	}

	s, err := NewWSServer("unix://"+sock, "hello", "", "/ws", 0, 0, false)
	if err != nil {
		t.Fatal(err)
	}
	done := make(chan error, 1)
	go func() {
		done <- s.ListenAndServe()
	}()

	client := &http.Client{
		Timeout: 5 * time.Second,
		Transport: &http.Transport{
			DialContext: func(ctx context.Context, _, _ string) (net.Conn, error) {
				var d net.Dialer
				return d.DialContext(ctx, "unix", sock)
			},
		},
	}

	var resp *http.Response
	for i := 0; i < 50; i++ {
		resp, err = client.Get("http://unix/")
		if err == nil {
			break
		}
		select {
		case err = <-done:
			t.Fatalf("server exited: %v", err)
		default:
		}
		time.Sleep(100 * time.Millisecond)
	}
	if err != nil {
		t.Fatalf("request over unix socket failed: %v", err)
	}
	io.Copy(io.Discard, resp.Body)
	resp.Body.Close()
	if resp.StatusCode != http.StatusNotFound {
		t.Fatalf("status = %d, want %d", resp.StatusCode, http.StatusNotFound)
	}
	if resp.Header.Get("Server") != "nginx" {
		t.Fatalf("Server header = %q, want nginx", resp.Header.Get("Server"))
	}

	if err := s.Shutdown(); err != nil {
		t.Fatal(err)
	}
	select {
	case err := <-done:
		if err != nil && !errors.Is(err, http.ErrServerClosed) {
			t.Fatalf("ListenAndServe returned %v", err)
		}
	case <-time.After(5 * time.Second):
		t.Fatal("server did not stop")
	}
	if _, err := os.Stat(sock); !os.IsNotExist(err) {
		t.Fatalf("socket file still exists after shutdown: %v", err)
	}
}

func TestWSServerUnixSocketPathRequired(t *testing.T) {
	s, err := NewWSServer("unix://", "hello", "", "/ws", 0, 0, false)
	if err != nil {
		t.Fatal(err)
	}
	if err := s.ListenAndServe(); err == nil {
		t.Fatal("expected error for empty unix socket path")
	}
}

func TestWSServerUnixSocketRejectedWithDomain(t *testing.T) {
	s, err := NewWSServer("unix:///tmp/brook.sock", "hello", "example.com", "/ws", 0, 0, false)
	if err != nil {
		t.Fatal(err)
	}
	if err := s.ListenAndServe(); err == nil {
		t.Fatal("expected error for unix socket with domain")
	}
}
