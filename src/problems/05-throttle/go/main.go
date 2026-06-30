package main

import (
	"fmt"
	"time"
)

func throttle(fn func(any), delay int) func(args ...any) {
	isThrottle := false
	return func(args ...any) {
		if isThrottle {
			return
		}

		fn(args)
		isThrottle = true
		time.AfterFunc(time.Duration(delay)*time.Millisecond, func() {
			isThrottle = false
		})

	}
}
func main() {
	log := throttle(func(a any) {
		fmt.Println(a)
	}, 2000)

	log("a")
	log("b")
	log("b")
	log("b")
	log("b")
	log("b")
	time.Sleep(3 * time.Second)
	log("c")

}
