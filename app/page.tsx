"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { StaticImageData } from "next/image";
import Image from "next/image";

type FilterType = "all" | "build" | "design" | "scale";

type Service = {
  num: string;
  title: string;
  cat: Exclude<FilterType, "all">;
  desc: string;
};

type Project = {
  num: string;
  cat: string;
  title: string;
  desc: string;
  tags: string[];
  image: StaticImageData | string;
};

type Testimonial = {
  quote: string;
  author: string;
  role: string;
};


const ArrowUpRight = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <path d="M7 17L17 7M17 7H8M17 7V16" />
  </svg>
);


const services: Service[] = [
  {
    num: "01",
    title: "Frontend Engineering",
    cat: "build",
    desc:
      "Pixel-accurate builds in React and TypeScript, animated with intent and shipped fast.",
  },
  {
    num: "02",
    title: "Design Systems",
    cat: "design",
    desc:
      "Component libraries that keep growing products visually disciplined at scale.",
  },
  {
    num: "03",
    title: "Performance Tuning",
    cat: "scale",
    desc:
      "Audits and rebuilds that turn sluggish pages into sub-second experiences.",
  },
  {
    num: "04",
    title: "Motion & Interaction",
    cat: "design",
    desc:
      "Scroll-driven storytelling and micro-interactions that feel handcrafted.",
  },
  {
    num: "05",
    title: "API & Backend Wiring",
    cat: "build",
    desc:
      "Clean integrations with Node.js services so the frontend never waits on guesswork.",
  },
  {
    num: "06",
    title: "Product Consulting",
    cat: "scale",
    desc:
      "Technical direction for teams deciding what to build — and what to cut.",
  },
];


const projects: Project[] = [
  {
    num: "01",
    image: "/Projects/screencapture-mokes-vercel-app-2026-07-07-11_13_03~2.jpg",
    cat: "E-commerce · Multi-Category Platform",
    title: "Mokès",
    desc:
      "A complete e-commerce platform built for fashion, home, gifts, furniture, and lifestyle products with advanced shopping features including filtering, wishlists, order tracking, currency selection, and a seamless checkout experience.",
    tags: [
      "Next.js",
      "MongoDB",
      "Tailwind CSS",
      "Cloudinary",
    ],
  },

  {
    num: "02",
    image: "/Projects/Screenshot 2026-07-30 203058.png",
    cat: "Construction · Corporate Website",
    title: "Scenthub Realty & Construction",
    desc:
      "A premium construction company website designed to showcase large-scale projects, services, and company expertise while creating a trustworthy digital presence for clients.",
    tags: [
      "Next.js",
      "GSAP",
      "SEO",
      "UI/UX",
    ],
  },

  {
    num: "03",
    image: "/Projects/perfect-home-rouge.vercel.app_properties.jpg",
    cat: "Real Estate · Property Platform",
    title: "PerfectHome",
    desc:
      "A real estate website focused on presenting properties through an elegant user experience designed for discovery, engagement, and lead generation.",
    tags: [
      "React",
      "Next.js",
      "Responsive Design",
      "Conversion",
    ],
  },

  {
    num: "04",
    image: "/Projects/screencapture-localhost-3000-2025-10-13-03_32_09.jpg",
    cat: "E-commerce · Online Store",
    title: "Cusceda",
    desc:
      "A modern online store built around a smooth customer journey with strong product presentation, intuitive navigation, and a conversion-focused shopping experience.",
    tags: [
      "Shopify",
      "Liquid",
      "JavaScript",
      "E-commerce",
    ],
  },

  {
    num: "05",
    image: "/Projects/Screenshot 2026-08-02 170124.png",
    cat: "Pet Services · Business Website",
    title: "Crouch Valley Bespoke Dog Crating",
    desc:
      "A professional service website created to showcase bespoke dog crate solutions, improve brand credibility, and convert visitors into customers.",
    tags: [
      "WordPress",
      "SEO",
      "Business Website",
      "Design",
    ],
  },

  {
    num: "06",
    image: "/Projects/Screenshot 2026-08-02 170015.png",
    cat: "Food Business · Brand Website",
    title: "Carts of Chicago",
    desc:
      "A customer-focused website designed for a food brand with emphasis on branding, accessibility, and a clear customer journey.",
    tags: [
      "WordPress",
      "UI Design",
      "Branding",
      "SEO",
    ],
  },

  {
    num: "07",
    image: "/Projects/Screenshot 2026-08-02 165859.png",
    cat: "Food · Service Website",
    title: "All American Hot Dog",
    desc:
      "A modern business website designed to highlight products, strengthen online presence, and create a simple experience for customers.",
    tags: [
      "Web Design",
      "Frontend",
      "Responsive",
      "Optimization",
    ],
  },

  {
    num: "08",
    image: "/Projects/Screenshot 2026-07-30 202607.png",
    cat: "Design System · UI Engineering",
    title: "Interface Design System",
    desc:
      "A reusable component system created to maintain consistency, improve development speed, and establish a scalable visual language.",
    tags: [
      "React",
      "Components",
      "Figma",
      "UI Systems",
    ],
  },

  {
    num: "09",
    image: "/Projects/Screenshot 2026-07-30 202947.png",
    cat: "Performance · Web Optimization",
    title: "Performance Engineering",
    desc:
      "Optimization work focused on improving loading speed, user experience, accessibility, and overall website performance.",
    tags: [
      "Next.js",
      "Core Web Vitals",
      "SEO",
      "Optimization",
    ],
  },

  {
    num: "10",
    image: "/Projects/Screenshot 2026-08-02 165346.png",
    cat: "Creative Development · Portfolio",
    title: "Personal Portfolio Experience",
    desc:
      "A motion-driven portfolio experience combining storytelling, animation, and modern frontend engineering to create an immersive digital presence.",
    tags: [
      "Next.js",
      "GSAP",
      "Animation",
      "Performance",
    ],
  },
];


const testimonials: Testimonial[] = [
  {
    quote:
      "Tomilayo transformed our online store into a fast, intuitive shopping experience. The attention to detail, performance, and user experience exceeded our expectations.",
    author: "Daniel Morgan",
    role: "Founder, Mokès",
  },
  {
    quote:
      "Our new construction website finally reflects the quality of our work. The animations, layout, and professionalism have made a huge difference in how clients perceive our brand.",
    author: "Oluwatobiloba Adeyemi",
    role: "Managing Director, Scenthub Realty & Construction",
  },
  {
    quote:
      "The PerfectHome platform feels modern, responsive, and incredibly easy to use. Communication throughout the project was excellent, and every requirement was delivered.",
    author: "Ayobami Bennett",
    role: "Operations Manager, PerfectHome",
  },
  {
    quote:
      "From product pages to checkout, every part of our e-commerce website was carefully crafted. Customers immediately noticed the improvement.",
    author: "Olivia Carter",
    role: "Owner, Cusceda",
  },
  // {
  //   quote:
  //     "Tomilayo delivered a polished business website that perfectly captured our brand. Professional, reliable, and a pleasure to work with from start to finish.",
  //   author: "James Richardson",
  //   role: "Director, Crouch Valley Bespoke Dog Crating",
  // },
];


function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return {
    ref,
    inView,
  };
}


function Reveal({
  children,
  delay,
  className = "",
}: {
  children: React.ReactNode;
  delay?: 1 | 2 | 3;
  className?: string;
}) {
  const { ref, inView } = useReveal();

  return (
    <div
      ref={ref}
      className={`reveal ${
        inView ? "in" : ""
      } ${delay ? `reveal-delay-${delay}` : ""} ${className}`}
    >
      {children}
    </div>
  );
}


export default function Home() {
  const railFillRef = useRef<HTMLDivElement | null>(null);
  const orbOneRef = useRef<HTMLDivElement | null>(null);
  const orbTwoRef = useRef<HTMLDivElement | null>(null);

  /**
   * Scroll progress rail + floating orb movement
   */
  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const html = document.documentElement;

      const scrollTop = html.scrollTop;
      const maxScroll = html.scrollHeight - html.clientHeight;

      const progress =
        maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

      if (railFillRef.current) {
        railFillRef.current.style.height = `${progress}%`;
      }

      if (orbOneRef.current) {
        orbOneRef.current.style.transform =
          `translateY(${scrollTop * 0.12}px)`;
      }

      if (orbTwoRef.current) {
        orbTwoRef.current.style.transform =
          `translateY(${-scrollTop * 0.08}px)`;
      }

      ticking = false;
    };


    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };


    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true,
      }
    );

    updateScroll();


    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );

  }, []);



  /**
   * Service filter
   */
  const [filter, setFilter] =
    useState<FilterType>("all");


  const filteredServices = useMemo(() => {
    if (filter === "all") {
      return services;
    }

    return services.filter(
      (service) =>
        service.cat === filter
    );

  }, [filter]);



  /**
   * Project carousel
   */
  const trackRef =
    useRef<HTMLDivElement | null>(null);


  const [current, setCurrent] =
    useState(0);


  const dragState = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
  });


  function cardWidth() {
    const track = trackRef.current;

    if (!track || !track.firstElementChild) {
      return 0;
    }

    const card = track.firstElementChild as HTMLElement;

    return card.getBoundingClientRect().width + 26;
  }


  function scrollByCard(
    direction: 1 | -1
  ) {

    trackRef.current?.scrollBy({
      left:
        direction * cardWidth(),
      behavior:
        "smooth",
    });

  }


  useEffect(() => {

    const track =
      trackRef.current;


    if (!track) return;



    const mouseDown =
      (event: MouseEvent) => {

        dragState.current.isDown =
          true;


        track.classList.add(
          "dragging"
        );


        dragState.current.startX =
          event.pageX -
          track.offsetLeft;


        dragState.current.scrollLeft =
          track.scrollLeft;

      };



    const mouseUp = () => {

      dragState.current.isDown =
        false;


      track.classList.remove(
        "dragging"
      );

    };



    const mouseMove =
      (event: MouseEvent) => {

        if (
          !dragState.current.isDown
        ) {
          return;
        }


        event.preventDefault();


        const x =
          event.pageX -
          track.offsetLeft;


        const walk =
          (
            x -
            dragState.current.startX
          ) * 1.4;



        track.scrollLeft =
          dragState.current.scrollLeft -
          walk;

      };



    const updateIndex = () => {

      const width =
        cardWidth();


      if (!width) return;


      const index =
        Math.round(
          track.scrollLeft /
          width
        );


      setCurrent(
        Math.min(
          Math.max(index, 0),
          projects.length - 1
        )
      );

    };



    track.addEventListener(
      "mousedown",
      mouseDown
    );


    track.addEventListener(
      "mouseup",
      mouseUp
    );


    track.addEventListener(
      "mouseleave",
      mouseUp
    );


    track.addEventListener(
      "mousemove",
      mouseMove
    );


    track.addEventListener(
      "scroll",
      updateIndex,
      {
        passive: true,
      }
    );



    return () => {

      track.removeEventListener(
        "mousedown",
        mouseDown
      );


      track.removeEventListener(
        "mouseup",
        mouseUp
      );


      track.removeEventListener(
        "mouseleave",
        mouseUp
      );


      track.removeEventListener(
        "mousemove",
        mouseMove
      );


      track.removeEventListener(
        "scroll",
        updateIndex
      );

    };


  }, []);


  /**
   * Testimonials
   */
  const [tIndex, setTIndex] =
    useState(0);


  const timer =
    useRef<ReturnType<
      typeof setInterval
    > | null>(null);



  function startTimer() {

    if (timer.current) {
      clearInterval(
        timer.current
      );
    }


    timer.current =
      setInterval(() => {

        setTIndex(
          (index) =>
            (
              index + 1
            ) %
            testimonials.length
        );

      }, 5200);

  }




  useEffect(() => {

    startTimer();


    return () => {

      if (timer.current) {
        clearInterval(
          timer.current
        );
      }

    };

  }, []);




  function changeTestimonial(
    index:number
  ){

    setTIndex(index);

    startTimer();

  }




  return (
    <>
      <div className="atmosphere">

        <div
          className="orb one"
          ref={orbOneRef}
        />

        <div
          className="orb two"
          ref={orbTwoRef}
        />

      </div>

      <div className="grain" />

      <div className="rail">

        <span className="rail-index">
          SCROLL
        </span>


        <div className="rail-track">

          <div
            className="rail-fill"
            ref={railFillRef}
          />

        </div>

      </div>

      <header>

        <div className="logo">
          Tomilayo{" "}
          <span>
            Olajide
          </span>
        </div>

        <nav className="nav-links">

          <ul>

            <li>
              <Link href="#about">
                About
              </Link>
            </li>


            <li>
              <Link href="#selections">
                Selections
              </Link>
            </li>


            <li>
              <Link href="#work">
                Work
              </Link>
            </li>


            <li>
              <Link href="#contact">
                Contact
              </Link>
            </li>

          </ul>

        </nav>

        <Link
          href="#contact"
          className="btn btn-ghost"
          style={{
            padding:"11px 22px"
          }}
        >
          Let&apos;s Talk
        </Link>

      </header>
      
      <main>

        <section className="hero">

          <div className="eyebrow">
            Web Developer &amp; Interface Engineer
          </div>


          <h1 className="reveal in">
            Interfaces built with{" "}
            <em>
              quiet precision.
            </em>
          </h1>



          <p className="hero-sub reveal in reveal-delay-1">

            I design and build premium web experiences —
            where motion, type, and performance are treated
            as a single discipline. Based on the web,
            working with brands who want their product
            to feel inevitable.

          </p>




          <div className="hero-actions reveal in reveal-delay-2">

            <Link
              href="#work"
              className="btn btn-primary"
            >

              View Selected Work

              <ArrowUpRight />

            </Link>



            <Link
              href="#contact"
              className="btn btn-ghost"
            >

              Start a Project

              <ArrowUpRight />

            </Link>


          </div>





          <div className="hero-meta reveal in reveal-delay-3">


            <div>

              <strong>
                4+
              </strong>

              <span>
                Years Building
              </span>

            </div>



            <div>

              <strong>
                25+
              </strong>

              <span>
                Products Shipped
              </span>

            </div>



            <div>

              <strong>
                96%
              </strong>

              <span>
                Avg. Lighthouse Score
              </span>

            </div>


          </div>


        </section>

        <div className="marquee-wrap">

          <div className="marquee">

            {[0,1].map((item)=>(

              <span key={item}>

                React{" "}
                <em>
                  ●
                </em>{" "}

                TypeScript{" "}
                <em>
                  ●
                </em>{" "}

                Node.js{" "}
                <em>
                  ●
                </em>{" "}

                WebGL{" "}
                <em>
                  ●
                </em>{" "}

                Figma{" "}
                <em>
                  ●
                </em>{" "}

                GSAP{" "}
                <em>
                  ●
                </em>{" "}

                Next.js{" "}
                <em>
                  ●
                </em>{" "}

                Design Systems{" "}
                <em>
                  ●
                </em>


              </span>

            ))}


          </div>


        </div>


        <section
          className="about"
          id="about"
        >


          <div className="about-grid">


            <Reveal
              className="glass about-card"
            >

              <p>

                I&apos;m Tomilayo — a web developer who treats
                the browser as a craft material. My work sits
                at the intersection of engineering rigor and
                editorial-grade design: fast, accessible,
                and built to be remembered.

              </p>



              <p>

                Every project starts with a question —
                what should this feel like to use? —
                and every line of code answers to that.

              </p>


            </Reveal>






            <Reveal
              delay={1}
              className="stat-grid"
            >


              <div className="stat">

                <strong>
                  12
                </strong>

                <span>
                  Industries Served
                </span>

              </div>




              <div className="stat">

                <strong>
                  3.2s → 0.6s
                </strong>

                <span>
                  Avg. Load Time Cut
                </span>

              </div>





              <div className="stat">

                <strong>
                  15
                </strong>

                <span>
                  Design Systems Built
                </span>

              </div>





              <div className="stat">

                <strong>
                  100%
                </strong>

                <span>
                  Remote Collaboration
                </span>

              </div>


            </Reveal>


          </div>


        </section>

        <section
          className="selections"
          id="selections"
        >
          <Reveal
            className="section-head"
          >

            <div>


              <div className="section-tag">

                What I Do

              </div>




              <h2>

                A tight selection of disciplines,
                held to one standard.

              </h2>


            </div>



            <p>

              Filter by focus area —
              each one is practiced daily,
              not dabbled in.

            </p>


          </Reveal>


          <Reveal
            delay={1}
            className="select-tabs"
          >

            {(
              [
                "all",
                "build",
                "design",
                "scale",
              ] as FilterType[]
            )
            .map((item)=>(


              <button

                key={item}

                className={
                  `select-tab ${
                    filter === item
                    ? "active"
                    : ""
                  }`
                }


                onClick={() =>
                  setFilter(item)
                }

              >

                {item}

              </button>


            ))}


          </Reveal>

          <div className="select-grid">


            {filteredServices.map(
              (service,index)=>{


                const delay =
                  index % 3 === 1
                  ? 1
                  :
                  index % 3 === 2
                  ? 2
                  :
                  undefined;



                return (

                  <Reveal

                    key={service.num}

                    delay={delay}

                    className="glass select-card"

                  >

                    <span className="num">

                      {service.num}

                    </span>



                    <h3>

                      {service.title}

                    </h3>



                    <p>

                      {service.desc}

                    </p>


                  </Reveal>


                );


              })

            }


          </div>

        </section>

        <section
          className="work"
          id="work"
        >

          <Reveal className="section-head">

            <div>

              <div className="section-tag">
                Selected Work
              </div>


              <h2>
                Ten projects, chosen for how they were solved.
              </h2>

            </div>



            <p>
              Drag the row, or use the arrows — each piece
              links to how the problem was actually approached.
            </p>


          </Reveal>






          <Reveal
            delay={1}
            className="carousel-shell"
          >


            <div
              className="carousel-track"
              ref={trackRef}
            >


              {projects.map((project)=>(

                <article
                  className="glass work-card"
                  key={project.num}
                >

                  {/* <div className="work-thumb">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="work-image"
                    />

                    <div className="work-overlay" />

                    <span className="work-mono">
                      {project.num}
                    </span>
                  </div> */}

                  <div className="work-thumb">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="work-image"
                      />
                    ) : (
                      <div className="work-placeholder">
                        Project Image
                      </div>
                    )}

                    <div className="work-overlay" />

                    <span className="work-mono">
                      {project.num}
                    </span>
                  </div>


                  <div className="work-body">


                    <div className="cat">

                      {project.cat}

                    </div>




                    <h3>

                      {project.title}

                    </h3>



                    <p>

                      {project.desc}

                    </p>





                    <div className="work-tags">

                      {project.tags.map((tag)=>(

                        <span key={tag}>

                          {tag}

                        </span>

                      ))}


                    </div>


                  </div>



                </article>


              ))}


            </div>


            <div className="carousel-controls">


              <div className="car-index">


                <strong>

                  {String(current + 1).padStart(
                    2,
                    "0"
                  )}

                </strong>


                {" / "}


                {String(projects.length).padStart(
                  2,
                  "0"
                )}


              </div>







              <div className="carousel-buttons">


                <button

                  className="car-btn"

                  aria-label="Previous project"

                  onClick={() =>
                    scrollByCard(-1)
                  }

                >

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >

                    <path d="M15 18l-6-6 6-6"/>

                  </svg>


                </button>







                <button

                  className="car-btn"

                  aria-label="Next project"

                  onClick={() =>
                    scrollByCard(1)
                  }

                >

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >

                    <path d="M9 18l6-6-6-6"/>

                  </svg>


                </button>



              </div>


            </div>



          </Reveal>



        </section>


        <section className="testimonials">


          <Reveal className="section-head">


            <div>

              <div className="section-tag">

                Client Word

              </div>



              <h2>

                What it&apos;s like on the other side
                of the project.

              </h2>


            </div>


          </Reveal>








          <Reveal
            delay={1}
            className="glass t-wrap"
          >


            <div className="t-quote-mark">

              &ldquo;

            </div>






            {testimonials.map(
              (testimonial,index)=>(

                <div

                  className={
                    `t-slide ${
                      index === tIndex
                      ? "active"
                      : ""
                    }`
                  }

                  key={testimonial.author}

                >


                  <p>

                    {testimonial.quote}

                  </p>



                  <div className="t-author">

                    {testimonial.author}

                  </div>



                  <div className="t-role">

                    {testimonial.role}

                  </div>



                </div>


              )

            )}








            <div className="t-dots">


              {testimonials.map(
                (testimonial,index)=>(


                  <button

                    key={testimonial.author}

                    className={
                      `t-dot ${
                        index === tIndex
                        ? "active"
                        : ""
                      }`
                    }


                    onClick={() =>
                      changeTestimonial(index)
                    }


                    aria-label={
                      `Show testimonial ${index + 1}`
                    }


                    aria-current={
                      index === tIndex
                      ? "true"
                      : undefined
                    }


                  />



                )

              )}


            </div>



          </Reveal>


        </section>


        <section
          className="cta"
          id="contact"
        >



          <Reveal
            className="glass cta-panel"
          >


            <div className="cta-tag">

              Availability — Open for Q3 Projects

            </div>





            <h2>

              Let&apos;s build something{" "}

              <em>
                notch-worthy.
              </em>


            </h2>






            <p className="hero-sub">

              Tell me what you&apos;re building.
              If it&apos;s a good fit, you&apos;ll hear
              back within a day, not a week.

            </p>






            <div className="cta-actions">



              <a

                href="mailto:oluwatomilayoolajide2023@gmail.com"

                className="btn btn-primary"

              >

                Email Tomilayo

                <ArrowUpRight />

              </a>







              <a

                href="https://github.com/tomilayo21"

                target="_blank"
                
                rel="noopener noreferrer"

                className="btn btn-ghost"

              >

                {/* Download Résumé */}

                View GitHub


                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >

                  <path d="M12 5v14M5 12l7 7 7-7"/>

                </svg>



              </a>


            </div>



          </Reveal>



        </section>



      </main>

      <footer>


        <div className="logo">

          Tomilayo{" "}

          <span>

            Olajide

          </span>


        </div>


        <ul className="footer-links">

          <li>
            <a
              href="https://github.com/tomilayo21"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </li>


          <li>
            <a
              href="https://x.com/tomi_layoo"
              target="_blank"
              rel="noopener noreferrer"
            >
              X
            </a>
          </li>


          <li>
            <a
              href="https://www.tiktok.com/@buildwithtomilayo_o"
              target="_blank"
              rel="noopener noreferrer"
            >
              TikTok
            </a>
          </li>


          <li>
            <a
              href="https://wa.me/2349021520956"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </li>

        </ul>






        <div className="footer-note">
          © {new Date().getFullYear()} Tomilayo Olajide.
          Built with intent.
        </div>



      </footer>

    </>
  );
}