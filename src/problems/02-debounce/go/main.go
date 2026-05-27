package main

import (
	"fmt"
	"sync"
	"time"
)

func debounce(callback func(any), delay int) func(any) {
	var mu sync.Mutex
	var timer *time.Timer

	return func(arg any) {
		mu.Lock()
		defer mu.Unlock()

		if timer != nil {
			timer.Stop()
		}

		timer = time.AfterFunc(time.Duration(delay)*time.Millisecond, func() {
			callback(arg)
		})
	}
}

func main() {
	printLog := func(val any) {
		fmt.Printf("[%s] Executed with value: %v\n", time.Now().Format("15:04:05.000"), val)
	}

	debouncedPrint := debounce(printLog, 500)

	fmt.Printf("[%s] Starting rapid calls...\n", time.Now().Format("15:04:05.000"))

	debouncedPrint("A")
	time.Sleep(100 * time.Millisecond) // Not enough time has passed
	debouncedPrint("B")
	time.Sleep(100 * time.Millisecond) // Not enough time has passed
	debouncedPrint("C")                // This is the last call, it should execute after 500ms

	time.Sleep(1 * time.Second)
}
