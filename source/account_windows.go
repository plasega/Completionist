package main

import (
	"errors"
	"runtime"
	"syscall"
	"unsafe"
)

type dataBlob struct {
	size uint32
	data *byte
}

var (
	crypt32       = syscall.NewLazyDLL("crypt32.dll")
	protectData   = crypt32.NewProc("CryptProtectData")
	unprotectData = crypt32.NewProc("CryptUnprotectData")
	freeBlob      = syscall.NewLazyDLL("kernel32.dll").NewProc("LocalFree")
)

func protectAccount(data []byte) ([]byte, error) {
	return transformAccount(protectData, data)
}

func unprotectAccount(data []byte) ([]byte, error) {
	return transformAccount(unprotectData, data)
}

func transformAccount(proc *syscall.LazyProc, data []byte) ([]byte, error) {
	if len(data) == 0 {
		return nil, errors.New("empty credential data")
	}
	const uiForbidden = 1
	input := dataBlob{size: uint32(len(data)), data: &data[0]}
	var output dataBlob
	ok, _, err := proc.Call(uintptr(unsafe.Pointer(&input)), 0, 0, 0, 0,
		uiForbidden, uintptr(unsafe.Pointer(&output)))
	runtime.KeepAlive(data)
	if ok == 0 {
		return nil, err
	}
	if output.data == nil {
		return nil, errors.New("empty credential result")
	}
	defer freeBlob.Call(uintptr(unsafe.Pointer(output.data)))
	result := unsafe.Slice(output.data, int(output.size))
	defer clear(result)
	return append([]byte(nil), result...), nil
}
