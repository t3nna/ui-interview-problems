// bun test src/problems/02-debounce/test/debounce.test.ts

export function debounce<F extends (...args: any[]) => void>(fn: F, delay: number) {
  let id: string | number | NodeJS.Timeout | undefined
  return function debounced(this: unknown, ...args: Parameters<F>){
    if (id){
      clearTimeout(id)
    }
    id = setTimeout(()=>{
      fn.apply(this, args)
    }, delay)

  }
}

// --- Examples ---
// Uncomment to test your implementation:

const log = debounce((msg: string) => console.log(msg), 3000)
log('a')  // cancelled by next call
log('b')  // cancelled by next call
log('c')  // only this one fires after 300ms → "c"
