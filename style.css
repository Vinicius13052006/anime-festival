:root {
    --navy-900: #050d24;
    --navy-800: #0a1a3f;
    --navy-700: #0f2557;
    --blue-600: #1546c4;
    --blue-500: #1e6bff;
    --blue-400: #3d8bff;
    --cyan: #00d4ff;
    --ice: #cfe6ff;
    --white: #fff;
    --text: #dce9ff;
    --muted: #8fa8d6;
    --radius: 18px;
    --shadow: 0 20px 50px -20px rgba(0, 60, 255, .45);
    --grad: linear-gradient(135deg, var(--blue-500), var(--cyan));
    --topbar-h: 38px;
    --header-h: 72px;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0
}

[hidden] {
    display: none !important
}

html {
    scroll-behavior: smooth;
    scroll-padding-top: calc(var(--header-h) + 16px)
}

body {
    font-family: 'Poppins', system-ui, sans-serif;
    background: var(--navy-900);
    color: var(--text);
    line-height: 1.6;
    overflow-x: hidden
}

body.menu-open {
    overflow: hidden
}

a {
    color: inherit;
    text-decoration: none
}

ul {
    list-style: none
}

img {
    max-width: 100%;
    display: block
}

.container {
    width: min(1200px, 92%);
    margin-inline: auto
}

/* ---------- Topbar letreiro ---------- */
.topbar {
    height: var(--topbar-h);
    background: var(--grad);
    overflow: hidden;
    display: flex;
    align-items: center;
    position: relative;
    z-index: 60
}

.topbar__track {
    display: flex;
    gap: 3rem;
    white-space: nowrap;
    animation: marquee 30s linear infinite;
    font-weight: 700;
    font-size: .8rem;
    letter-spacing: .08em;
    color: var(--navy-900);
    padding-left: 3rem;
    width: max-content
}

.topbar:hover .topbar__track {
    animation-play-state: paused
}

@keyframes marquee {
    to {
        transform: translateX(-50%)
    }
}

/* ---------- Header ---------- */
.header {
    position: sticky;
    top: 0;
    z-index: 58;
    height: var(--header-h);
    background: rgba(5, 13, 36, .75);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid rgba(61, 139, 255, .18);
    transition: background .3s, box-shadow .3s
}

.header.scrolled {
    background: rgba(5, 13, 36, .95);
    box-shadow: 0 10px 30px -10px rgba(0, 0, 0, .6)
}

.header__inner {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem
}

.logo {
    display: flex;
    align-items: center;
    gap: .6rem;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.6rem;
    letter-spacing: .04em;
    color: var(--white)
}

.logo__mark {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border-radius: 12px;
    background: var(--grad);
    color: var(--navy-900);
    font-size: 1.4rem;
    box-shadow: 0 0 20px rgba(0, 212, 255, .5)
}

.logo__text strong {
    color: var(--cyan);
    font-weight: 400
}

.nav {
    display: flex;
    align-items: center;
    gap: 1rem
}

.nav__list {
    display: flex;
    align-items: center;
    gap: .15rem
}

.nav__item {
    position: relative
}

.nav__link {
    display: flex;
    align-items: center;
    gap: .35rem;
    padding: .6rem .75rem;
    border-radius: 10px;
    font-size: .85rem;
    font-weight: 600;
    color: var(--ice);
    background: none;
    border: 0;
    cursor: pointer;
    font-family: inherit;
    transition: color .2s, background .2s
}

.nav__link:hover,
.nav__item.open>.nav__link {
    color: var(--white);
    background: rgba(30, 107, 255, .18)
}

.nav__link .chev {
    width: 8px;
    height: 8px;
    border-right: 2px solid currentColor;
    border-bottom: 2px solid currentColor;
    transform: rotate(45deg) translateY(-2px);
    transition: transform .25s
}

.nav__item.open .chev {
    transform: rotate(-135deg) translateY(-2px)
}

.dropdown {
    position: absolute;
    top: calc(100% + 10px);
    left: 0;
    min-width: 290px;
    max-height: 70vh;
    overflow: auto;
    background: var(--navy-800);
    border: 1px solid rgba(61, 139, 255, .25);
    border-radius: 14px;
    padding: .5rem;
    box-shadow: var(--shadow);
    opacity: 0;
    visibility: hidden;
    transform: translateY(8px);
    transition: .25s
}

.nav__item:hover .dropdown,
.nav__item.open .dropdown {
    opacity: 1;
    visibility: visible;
    transform: none
}

.nav__item:last-child .dropdown {
    left: auto;
    right: 0
}

.dropdown a {
    display: block;
    padding: .55rem .8rem;
    border-radius: 8px;
    font-size: .84rem;
    color: var(--ice);
    transition: .2s
}

.dropdown a:hover {
    background: rgba(30, 107, 255, .2);
    color: var(--white);
    padding-left: 1.1rem
}

.dropdown .is-text {
    display: block;
    padding: .55rem .8rem;
    font-size: .84rem;
    color: var(--muted)
}

.burger {
    display: none;
    width: 46px;
    height: 46px;
    border-radius: 12px;
    border: 1px solid rgba(61, 139, 255, .35);
    background: rgba(30, 107, 255, .12);
    cursor: pointer;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    z-index: 70
}

.burger span {
    width: 22px;
    height: 2px;
    background: var(--white);
    border-radius: 2px;
    transition: .3s
}

.burger.active span:nth-child(1) {
    transform: translateY(7px) rotate(45deg)
}

.burger.active span:nth-child(2) {
    opacity: 0
}

.burger.active span:nth-child(3) {
    transform: translateY(-7px) rotate(-45deg)
}

.overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 5, 20, .6);
    backdrop-filter: blur(3px);
    opacity: 0;
    visibility: hidden;
    transition: .3s;
    z-index: 55
}

.overlay.show {
    opacity: 1;
    visibility: visible
}

/* ---------- Buttons ---------- */
.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: .5rem;
    padding: .7rem 1.3rem;
    border-radius: 999px;
    font-weight: 700;
    font-size: .9rem;
    transition: transform .2s, box-shadow .2s, background .2s;
    border: 2px solid transparent;
    cursor: pointer;
    text-align: center
}

.btn--primary {
    background: var(--grad);
    color: var(--navy-900);
    box-shadow: 0 8px 25px -8px rgba(0, 212, 255, .7)
}

.btn--primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 35px -8px rgba(0, 212, 255, .9)
}

.btn--ghost {
    border-color: rgba(207, 230, 255, .4);
    color: var(--white)
}

.btn--ghost:hover {
    background: rgba(255, 255, 255, .08);
    border-color: var(--cyan)
}

.btn--light {
    background: var(--white);
    color: var(--blue-600)
}

.btn--light:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px -8px rgba(0, 0, 0, .4)
}

.btn--lg {
    padding: 1rem 1.8rem;
    font-size: 1rem
}

/* ---------- Hero ---------- */
.hero {
    position: relative;
    min-height: calc(100vh - var(--header-h) - var(--topbar-h));
    display: flex;
    align-items: center;
    padding: 5rem 0 6rem;
    overflow: hidden;
    background: radial-gradient(ellipse at top, var(--navy-700), var(--navy-900) 70%)
}

.hero__bg {
    position: absolute;
    inset: 0;
    pointer-events: none
}

.hero__slides {
    position: absolute;
    inset: 0
}

.hero__slide {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center 30%;
    opacity: 0;
    transform: scale(1.08);
    transition: opacity 1.6s ease, transform 8s ease-out
}

.hero__slide.active {
    opacity: 1;
    transform: scale(1)
}

.hero__shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(5, 13, 36, .6) 0%, rgba(10, 26, 63, .5) 45%, rgba(5, 13, 36, .95) 100%), linear-gradient(135deg, rgba(30, 107, 255, .35), rgba(0, 212, 255, .1));
    opacity: 0;
    transition: opacity 1s
}

.hero.has-banner .hero__shade {
    opacity: 1
}

.hero.has-banner .orb {
    opacity: .25
}

.hero__dots {
    position: absolute;
    bottom: 4.5rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: .5rem;
    z-index: 3;
    pointer-events: auto
}

.hero__dots button {
    width: 10px;
    height: 10px;
    border-radius: 999px;
    border: 0;
    background: rgba(207, 230, 255, .4);
    cursor: pointer;
    transition: .3s
}

.hero__dots button.active {
    width: 28px;
    background: var(--cyan)
}

.hero__grid {
    position: absolute;
    inset: 0;
    background-image: linear-gradient(rgba(61, 139, 255, .08) 1px, transparent 1px), linear-gradient(90deg, rgba(61, 139, 255, .08) 1px, transparent 1px);
    background-size: 50px 50px;
    mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%)
}

.orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: .55;
    animation: float 12s ease-in-out infinite
}

.orb--1 {
    width: 420px;
    height: 420px;
    background: var(--blue-500);
    top: -120px;
    left: -100px
}

.orb--2 {
    width: 360px;
    height: 360px;
    background: var(--cyan);
    bottom: -140px;
    right: -80px;
    animation-delay: -4s;
    opacity: .35
}

.orb--3 {
    width: 260px;
    height: 260px;
    background: #4b3dff;
    top: 40%;
    left: 55%;
    animation-delay: -8s;
    opacity: .35
}

@keyframes float {
    50% {
        transform: translate(30px, -30px) scale(1.08)
    }
}

.sakura span {
    position: absolute;
    top: -20px;
    width: 12px;
    height: 12px;
    background: linear-gradient(135deg, #bfe3ff, #6fb6ff);
    border-radius: 12px 0;
    opacity: .7;
    animation: fall linear infinite
}

@keyframes fall {
    to {
        transform: translate(120px, 110vh) rotate(720deg)
    }
}

.hero__content {
    position: relative;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center
}

.badges {
    display: flex;
    gap: .6rem;
    margin-bottom: 1.4rem;
    flex-wrap: wrap;
    justify-content: center
}

.badge {
    padding: .4rem 1rem;
    border-radius: 999px;
    background: var(--grad);
    color: var(--navy-900);
    font-weight: 800;
    font-size: .8rem;
    letter-spacing: .1em
}

.badge--outline {
    background: transparent;
    color: var(--cyan);
    border: 2px solid var(--cyan)
}

.hero__title {
    font-family: 'Bebas Neue', sans-serif;
    font-weight: 400;
    font-size: clamp(3.2rem, 11vw, 8rem);
    line-height: .92;
    color: var(--white);
    letter-spacing: .02em
}

.hero__jp {
    display: block;
    font-family: 'Poppins', sans-serif;
    font-size: clamp(.85rem, 2.4vw, 1.2rem);
    letter-spacing: .5em;
    color: var(--cyan);
    margin-bottom: .8rem;
    font-weight: 500
}

.glow {
    display: block;
    background: var(--grad);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    filter: drop-shadow(0 0 25px rgba(0, 212, 255, .45))
}

.hero__subtitle {
    max-width: 620px;
    margin: 1.4rem auto 2rem;
    color: var(--ice);
    font-size: clamp(.95rem, 2.2vw, 1.1rem)
}

.countdown {
    display: flex;
    gap: clamp(.5rem, 2vw, 1rem);
    margin-bottom: 2.2rem
}

.countdown__item {
    min-width: clamp(68px, 18vw, 96px);
    padding: .9rem .5rem;
    border-radius: 16px;
    background: rgba(15, 37, 87, .6);
    border: 1px solid rgba(61, 139, 255, .35);
    backdrop-filter: blur(8px);
    box-shadow: inset 0 0 20px rgba(30, 107, 255, .15)
}

.countdown__item span {
    display: block;
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(2rem, 6vw, 3rem);
    line-height: 1;
    color: var(--white)
}

.countdown__item small {
    font-size: .72rem;
    text-transform: uppercase;
    letter-spacing: .15em;
    color: var(--muted)
}

.countdown__done {
    margin: -1rem 0 2rem;
    padding: .7rem 1.3rem;
    border-radius: 12px;
    background: rgba(0, 212, 255, .1);
    border: 1px solid rgba(0, 212, 255, .4);
    color: var(--cyan);
    font-weight: 600
}

.hero__actions {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    justify-content: center
}

/* ---------- Quick info ---------- */
.quick {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.2rem;
    margin-top: -3.5rem;
    position: relative;
    z-index: 5
}

.quick__card {
    padding: 1.6rem;
    border-radius: var(--radius);
    background: linear-gradient(180deg, var(--navy-700), var(--navy-800));
    border: 1px solid rgba(61, 139, 255, .25);
    box-shadow: var(--shadow);
    display: flex;
    flex-direction: column;
    gap: .5rem;
    transition: transform .3s
}

.quick__card:hover {
    transform: translateY(-6px)
}

.quick__card--accent {
    background: linear-gradient(135deg, var(--blue-600), var(--blue-400));
    border-color: transparent
}

.quick__card--accent p {
    color: var(--white)
}

.quick__card .btn {
    margin-top: auto;
    align-self: flex-start
}

.quick__icon {
    font-size: 1.8rem
}

.quick__card h3 {
    font-size: .8rem;
    text-transform: uppercase;
    letter-spacing: .15em;
    color: var(--cyan)
}

.quick__card--accent h3 {
    color: var(--white)
}

.quick__card p {
    font-size: .92rem;
    color: var(--ice)
}

.quick__card strong {
    color: var(--white);
    font-size: 1.05rem
}

.warning {
    font-size: .8rem !important;
    color: #ffd36b !important;
    font-weight: 600
}

.link-arrow {
    margin-top: auto;
    color: var(--cyan);
    font-weight: 600;
    font-size: .88rem
}

.link-arrow::after {
    content: " →";
    transition: margin .2s
}

.link-arrow:hover::after {
    margin-left: 4px
}

/* ---------- Sections ---------- */
.section {
    padding: 5.5rem 0;
    position: relative
}

.section:nth-of-type(even) {
    background: linear-gradient(180deg, transparent, rgba(15, 37, 87, .35), transparent)
}

.section__head {
    text-align: center;
    margin-bottom: 2.8rem
}

.section__kicker {
    display: inline-block;
    font-size: .75rem;
    letter-spacing: .3em;
    color: var(--cyan);
    font-weight: 700;
    margin-bottom: .4rem
}

.section__title {
    font-family: 'Bebas Neue', sans-serif;
    font-weight: 400;
    font-size: clamp(2.4rem, 6vw, 3.6rem);
    color: var(--white);
    line-height: 1
}

.section__title::after {
    content: "";
    display: block;
    width: 70px;
    height: 4px;
    border-radius: 4px;
    background: var(--grad);
    margin: .8rem auto 0
}

.section__desc {
    color: var(--muted);
    max-width: 600px;
    margin: 1rem auto 0
}

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1rem
}

.card {
    position: relative;
    display: flex;
    align-items: center;
    gap: .9rem;
    padding: 1.1rem 1.2rem;
    border-radius: 14px;
    background: rgba(15, 37, 87, .45);
    border: 1px solid rgba(61, 139, 255, .2);
    transition: transform .25s, border-color .25s, background .25s, box-shadow .25s;
    overflow: hidden
}

.card::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--grad);
    opacity: 0;
    transition: opacity .25s;
    z-index: 0
}

.card>* {
    position: relative;
    z-index: 1
}

a.card:hover {
    transform: translateY(-4px);
    border-color: var(--cyan);
    box-shadow: 0 12px 30px -12px rgba(0, 212, 255, .6)
}

a.card:hover::before {
    opacity: .12
}

.card__icon {
    flex: 0 0 44px;
    height: 44px;
    display: grid;
    place-items: center;
    border-radius: 12px;
    background: rgba(30, 107, 255, .2);
    font-size: 1.3rem
}

.card__body {
    flex: 1;
    min-width: 0
}

.card__title {
    font-size: .9rem;
    font-weight: 600;
    color: var(--white);
    line-height: 1.35
}

.card__tag {
    display: inline-block;
    margin-top: .3rem;
    font-size: .68rem;
    font-weight: 700;
    letter-spacing: .08em;
    text-transform: uppercase;
    padding: .15rem .5rem;
    border-radius: 6px;
    background: rgba(0, 212, 255, .15);
    color: var(--cyan)
}

.card__tag--form {
    background: rgba(255, 211, 107, .15);
    color: #ffd36b
}

.card__arrow {
    color: var(--cyan);
    font-size: 1.1rem;
    transition: transform .25s
}

a.card:hover .card__arrow {
    transform: translateX(4px)
}

.card--static {
    border-style: dashed;
    opacity: .85
}

/* ---------- Location ---------- */
.location {
    display: grid;
    grid-template-columns: 1fr 1.3fr;
    gap: 1.5rem;
    align-items: stretch
}

.location__info {
    padding: 2rem;
    border-radius: var(--radius);
    background: linear-gradient(180deg, var(--navy-700), var(--navy-800));
    border: 1px solid rgba(61, 139, 255, .25)
}

.location__info h3 {
    font-family: 'Bebas Neue', sans-serif;
    font-weight: 400;
    font-size: 2.2rem;
    color: var(--white)
}

.location__list {
    margin: 1.2rem 0 1.6rem;
    display: grid;
    gap: .5rem
}

.location__actions {
    display: flex;
    flex-wrap: wrap;
    gap: .7rem
}

.location__map {
    border-radius: var(--radius);
    overflow: hidden;
    border: 1px solid rgba(61, 139, 255, .25);
    min-height: 340px
}

.location__map iframe {
    width: 100%;
    height: 100%;
    min-height: 340px;
    border: 0;
    filter: hue-rotate(185deg) invert(.9) saturate(.8)
}

/* ---------- CTA ---------- */
.cta {
    padding: 4rem 0 5rem
}

.cta__inner {
    text-align: center;
    padding: 3.5rem 2rem;
    border-radius: 28px;
    background: var(--grad);
    color: var(--navy-900);
    box-shadow: var(--shadow);
    position: relative;
    overflow: hidden
}

.cta__inner::after {
    content: "アニメ";
    position: absolute;
    right: -1rem;
    bottom: -2.5rem;
    font-size: 9rem;
    font-weight: 800;
    opacity: .08;
    pointer-events: none
}

.cta h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-weight: 400;
    font-size: clamp(2rem, 5vw, 3rem);
    line-height: 1.05
}

.cta p {
    margin: .8rem 0 1.6rem;
    font-weight: 500
}

.cta p a {
    text-decoration: underline;
    font-weight: 700
}

/* ---------- Footer ---------- */
.footer {
    background: #030817;
    border-top: 1px solid rgba(61, 139, 255, .2);
    padding: 3rem 0 1.2rem
}

.footer__inner {
    display: flex;
    justify-content: space-between;
    gap: 2rem;
    flex-wrap: wrap
}

.footer__text {
    margin-top: 1rem;
    color: var(--muted);
    font-size: .88rem
}

.footer__links {
    display: grid;
    grid-template-columns: repeat(2, auto);
    gap: .6rem 2rem;
    align-content: start
}

.footer__links a {
    color: var(--ice);
    font-size: .9rem
}

.footer__links a:hover {
    color: var(--cyan)
}

.footer__copy {
    text-align: center;
    color: var(--muted);
    font-size: .78rem;
    margin-top: 2rem;
    padding-top: 1.2rem;
    border-top: 1px solid rgba(61, 139, 255, .1)
}

.to-top {
    position: fixed;
    right: 1.2rem;
    bottom: 1.2rem;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 0;
    background: var(--grad);
    color: var(--navy-900);
    font-size: 1.3rem;
    font-weight: 800;
    cursor: pointer;
    box-shadow: var(--shadow);
    opacity: 0;
    visibility: hidden;
    transform: translateY(10px);
    transition: .3s;
    z-index: 40
}

.to-top.show {
    opacity: 1;
    visibility: visible;
    transform: none
}

/* ---------- Reveal ---------- */
.reveal {
    opacity: 0;
    transform: translateY(25px);
    transition: opacity .7s ease, transform .7s ease
}

.reveal.visible {
    opacity: 1;
    transform: none
}

/* ---------- Responsive ---------- */
@media (max-width:1100px) {
    .nav__link {
        padding: .55rem .5rem;
        font-size: .8rem
    }
}

@media (max-width:980px) {
    .burger {
        display: flex
    }

    .header,
    .header.scrolled {
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
        background: rgba(5, 13, 36, .97)
    }

    .nav {
        position: fixed;
        top: 0;
        right: 0;
        height: 100dvh;
        width: min(360px, 88vw);
        flex-direction: column;
        align-items: stretch;
        justify-content: flex-start;
        gap: 0;
        padding: calc(var(--header-h) + 1rem) 1rem 1.5rem;
        background: var(--navy-800);
        border-left: 1px solid rgba(61, 139, 255, .25);
        transform: translateX(100%);
        transition: transform .35s cubic-bezier(.7, 0, .3, 1);
        overflow-y: auto;
        z-index: 65
    }

    .nav.open {
        transform: none;
        box-shadow: -20px 0 50px rgba(0, 0, 0, .5)
    }

    .nav__list {
        flex-direction: column;
        align-items: stretch;
        gap: .25rem
    }

    .nav__link {
        width: 100%;
        justify-content: space-between;
        padding: .95rem 1rem;
        font-size: .95rem;
        background: rgba(30, 107, 255, .08)
    }

    .dropdown {
        position: static;
        min-width: 0;
        max-height: 0;
        overflow: hidden;
        opacity: 1;
        visibility: visible;
        transform: none;
        box-shadow: none;
        border: 0;
        background: transparent;
        padding: 0 0 0 .6rem;
        transition: max-height .35s ease
    }

    .nav__item:hover .dropdown {
        opacity: 1
    }

    .nav__item.open .dropdown {
        max-height: 1400px;
        padding-top: .3rem;
        padding-bottom: .4rem
    }

    .dropdown a {
        border-left: 2px solid rgba(61, 139, 255, .3);
        border-radius: 0 8px 8px 0
    }

    .nav__cta {
        margin-top: 1.2rem
    }

    .quick {
        grid-template-columns: repeat(2, 1fr)
    }

    .location {
        grid-template-columns: 1fr
    }
}

@media (max-width:560px) {
    :root {
        --header-h: 64px
    }

    .logo {
        font-size: 1.35rem
    }

    .logo__mark {
        width: 38px;
        height: 38px
    }

    .quick {
        grid-template-columns: 1fr;
        margin-top: -2.5rem
    }

    .hero {
        padding: 3.5rem 0 5rem
    }

    .hero__actions .btn {
        width: 100%
    }

    .cards {
        grid-template-columns: 1fr
    }

    .section {
        padding: 4rem 0
    }

    .footer__links {
        grid-template-columns: 1fr
    }
}

@media (prefers-reduced-motion:reduce) {

    *,
    *::before,
    *::after {
        animation: none !important;
        transition: none !important
    }

    .reveal {
        opacity: 1;
        transform: none
    }
}
