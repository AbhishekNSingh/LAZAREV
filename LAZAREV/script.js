function locomotiveAnimation() {
    gsap.registerPlugin(ScrollTrigger);

    const locoScroll = new LocomotiveScroll({
        el: document.querySelector("#main"),
        smooth: true,

        // for tablet smooth
        tablet: { smooth: true },

        // for mobile
        smartphone: { smooth: true }
    });
    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy("#main", {
        scrollTop(value) {
            return arguments.length
                ? locoScroll.scrollTo(value, 0, 0)
                : locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return {
                top: 0,
                left: 0,
                width: window.innerWidth,
                height: window.innerHeight
            };
        }
    });

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

    ScrollTrigger.refresh();
}
function loadingAnimation() {
    var tl = gsap.timeline()

    tl.from("#page1", {
        opacity: 0,
        // delay:0.2,
        duration: 0.3
    })
    tl.from("#page1", {
        transform: "scaleX(0.7) scaleY(0) translateY(80%)",
        borderRadius: "50px",
        ease: "expo.out"
    })
    tl.from("nav", {
        opacity: 0,
        duration: 0.5
    })

    tl.from("#page1 h1,#page1 p,#page1 div", {
        opacity: 0,
        duration: 0.2,
        stagger: 0.2
    })
}

function navAnimation() {
    var nav = document.querySelector("nav")


    nav.addEventListener("mouseenter", () => {
        var tl = gsap.timeline()

        tl.to("#nav-bottom", {
            height: "21vh"
        })
        tl.to("#nav-part2 h5", {
            display: "block"
        })
        tl.to("#nav-part2 h5 span", {
            y: 0,
            opacity: 1,
            duration: 0.2,
            stagger: {
                amount: 0.2
            }
        })
    })
    nav.addEventListener("mouseleave", () => {
        var tl = gsap.timeline()
        tl.to("#nav-part2 h5 span", {
            y: 15,
            opacity: 0,
            // duration:0.2,
            stagger: {
                amount: 0.2
            }
        })
        tl.to("#nav-part2 h5", {
            display: "none",
            duration: 0.1
        })
        tl.to("#nav-bottom", {
            height: 0,
            duration: 0.2
        })
    })


}

function page2Anim() {
    var rigthelem = document.querySelectorAll(".right-elem")


    rigthelem.forEach(function (elem) {
        elem.addEventListener("mouseenter", function () {
            gsap.to(elem.childNodes[3], {
                opacity: 1,
                scale: 1
            })
        })
        elem.addEventListener("mouseleave", function () {
            gsap.to(elem.childNodes[3], {
                opacity: 0,
                scale: 0
            })
        })
        elem.addEventListener("mousemove", function (dets) {
            gsap.to(elem.childNodes[3], {
                x: dets.x - elem.getBoundingClientRect().x - 50,
                y: dets.y - elem.getBoundingClientRect().y - 215 // ye dono ek functionn hai jisme exact position ki values aati hai nodelist ke form mai aur ye value minus isiliye kar rahe hai kyuki normally ye values consider kane se bahar bhaag jayega ye img isilie ye value ghata ke usko controll kar rahe hai
            })
        })
    })

}

function page3VideoAnimation() {
    var page3center = document.querySelector("#page3-center")
    var video = document.querySelector("#page3 video")


    page3center.addEventListener("click", () => {
        video.play()
        gsap.to(video, {
            transform: "scaleX(1)scaleY(1)",
            opacity: 1
        })
    })

    video.addEventListener('click', () => {
        video.pause()
        gsap.to(video, {
            transform: "scaleX(0.7)scaleY(0)",
            opacity: 0
        })
    })
}



function page5Animation() {
    var top1 = document.querySelector("#pagetop1")
    var video = document.querySelector("#pagetop1 video")


    var top2 = document.querySelector("#pagetop2")
    var video2 = document.querySelector("#pagetop2 video")


    var top3 = document.querySelector("#pagetop3")
    var video3 = document.querySelector("#pagetop3 video")


    top1.addEventListener("mouseenter", () => {
        video.play()
        gsap.to(video, {
            transform: "scaleX(1)scaleY(1)",
            opacity: 1
        })
    })
    top1.addEventListener("mouseleave", () => {
        video.pause()
        gsap.to(video, {
            transform: "scaleX(0.7)scaleY(0)",
            opacity: 0
        })
    })




    top2.addEventListener("mouseenter", () => {
        video2.play()
        gsap.to(video2, {
            transform: "scaleX(1)scaleY(1)",
            opacity: 1
        })
    })
    top2.addEventListener("mouseleave", () => {
        video2.pause()
        gsap.to(video2, {
            transform: "scaleX(0.7)scaleY(0)",
            opacity: 0
        })
    })



    top3.addEventListener("mouseenter", () => {
        video3.play()
        gsap.to(video3, {
            transform: "scaleX(1)scaleY(1)",
            opacity: 1
        })
    })
    top3.addEventListener("mouseleave", () => {
        video3.pause()
        gsap.to(video3, {
            transform: "scaleX(0.7)scaleY(0)",
            opacity: 0
        })
    })
}


function page8Animation() {
    gsap.from("#btm-part2 h5", {
        x: 0,
        duration: 1,
        scrollTrigger: {
            trigger: "#btm-part2",
            scroller: "body",
            // markers:true,
            start: "top 80%",
            end: "top 10%",
            scrub: true
        }
    })
    gsap.from("#btm-part3 h5", {
        x: 0,
        duration: 1,
        scrollTrigger: {
            trigger: "#btm-part3",
            scroller: "body",
            // markers:true,
            start: "top 80%",
            end: "top 10%",
            scrub: true
        }
    })
    gsap.from("#btm-part4 h5", {
        x: 0,
        duration: 1,
        scrollTrigger: {
            trigger: "#btm-part4",
            scroller: "body",
            // markers:true,
            start: "top 80%",
            end: "top 10%",
            scrub: true
        }
    })

}



// locomotiveAnimation()
loadingAnimation()
navAnimation()
page2Anim()
page3VideoAnimation()
page5Animation()
page8Animation()