//go:build !windows

package main

import "errors"

var errCredentialPlatform = errors.New("saved credentials require Windows DPAPI")

func protectAccount(_ []byte) ([]byte, error) {
	return nil, errCredentialPlatform
}

func unprotectAccount(_ []byte) ([]byte, error) {
	return nil, errCredentialPlatform
}
