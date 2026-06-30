// bun test src/problems/05-throttle/test/throttle.test.ts

export function throttle<F extends (...args: any[]) => void>(cb: F, delay: number):(...args: Parameters<F>) => void  {
  let isThrottle = false
  return function(this: unknown, ...args:Parameters<F>){
    if (isThrottle) {
      return
    }

    cb.apply(this, args)
    isThrottle = true


     setTimeout(() =>{
      isThrottle = false
    }, delay)
  }
}

function throttle2<F extends (...args: any[]) => void>(fn: F, delay: number): (...args: Parameters<F>)=>void{
  let lastCall = 0
  return function(this: unknown,...args) {
    const now = Date.now()
    if(now - lastCall >= delay){
        fn.apply(this, args)
      lastCall=now
    }
  }
}
// --- Examples ---
// Uncomment to test your implementation:

const log = throttle2((msg: string) => console.log(msg), 2300)
log('a')  // fires immediately → "a"
log('b')  // ignored (within 300ms)
log('c')  // ignored (within 300ms)
setTimeout(() => log('d'), 2400)  // fires → "d" (300ms passed)
