export default {
    mounted(el, binding) {
        console.log(el, binding);
        const callback = function (entries , observer) {
          if(entries[0].isIntersecting) {
              binding.value()
          }
        }

        const mutationObserver = new IntersectionObserver(callback)

        mutationObserver.observe(el)
    }
}
