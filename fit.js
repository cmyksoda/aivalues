// Twitter's in-app browser lays pages out at phone width instead of zooming out to 980px
// like other phone browsers, so shrink the desktop layout to fit
function fit_to_screen() {
    var root = document.documentElement
    root.style.zoom = ""
    var scale = Math.min(1, root.clientWidth / 980)
    root.style.zoom = scale
    root.style.setProperty("--fit", scale)
    root.style.setProperty("--screen-height", innerHeight + "px")
}
fit_to_screen()
window.addEventListener("resize", fit_to_screen)
