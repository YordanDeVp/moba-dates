"use client";

import { Barlow_Condensed, DM_Sans, Outfit } from "next/font/google";
import Image from "next/image";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Suspense, useState } from "react";

const bodyFont = DM_Sans({ subsets: ["latin"] });
const uiFont = Outfit({ subsets: ["latin"] });
const displayFont = Barlow_Condensed({ subsets: ["latin"], weight: "800" });

const players = [
  ["Luna", 23, "Mítico", "Mid", "Mage", "Busco jungla para subir de rango. Si perdemos, otra y ya."],
  ["Kai", 25, "Leyenda", "Jungla", "Asesino", "Busco amigos para jugar clásicas por la noche. Se aceptan malos chistes."],
  ["Mika", 22, "Épico", "Roam", "Soporte", "¿Una clásica y luego una cita? Me gustan los cafés largos y las partidas cortas."],
] as const;

// Google Material Symbols Rounded (FILL 1), Apache 2.0
// https://github.com/google/material-design-icons/blob/master/LICENSE
const symbols = {
  favorite: "M451.5-152q-14.5-5-25.5-16l-69-63q-106-97-191.5-192.5T80-634q0-94 63-157t157-63q53 0 100 22.5t80 61.5q33-39 80-61.5T660-854q94 0 157 63t63 157q0 115-85 211T602-230l-68 62q-11 11-25.5 16t-28.5 5q-14 0-28.5-5Z",
  arrow_forward: "M647-440H200q-17 0-28.5-11.5T160-480q0-17 11.5-28.5T200-520h447L451-716q-12-12-11.5-28t12.5-28q12-11 28-11.5t28 11.5l264 264q6 6 8.5 13t2.5 15q0 8-2.5 15t-8.5 13L508-188q-11 11-27.5 11T452-188q-12-12-12-28.5t12-28.5l195-195Z",
  close: "M480-424 284-228q-11 11-28 11t-28-11q-11-11-11-28t11-28l196-196-196-196q-11-11-11-28t11-28q11-11 28-11t28 11l196 196 196-196q11-11 28-11t28 11q11 11 11 28t-11 28L536-480l196 196q11 11 11 28t-11 28q-11 11-28 11t-28-11L480-424Z",
  auto_awesome: "m706-706-70-32q-6-3-8.5-8t-2.5-10q0-5 2.5-10t8.5-8l70-32 32-70q3-6 8-9t10-3q5 0 10 3t8 9l32 70 70 32q6 3 9 8t3 10q0 5-3 10t-9 8l-70 32-32 70q-3 6-8 8.5t-10 2.5q-5 0-10-2.5t-8-8.5l-32-70ZM260-380l-160-73q-9-4-13-11.5T83-480q0-8 4-15.5t13-11.5l160-73 73-160q4-9 11.5-13t15.5-4q8 0 15.5 4t11.5 13l73 160 160 73q9 4 13 11.5t4 15.5q0 8-4 15.5T620-453l-160 73-73 160q-4 9-11.5 13t-15.5 4q-8 0-15.5-4T333-220l-73-160Zm450 230-70-32q-6-3-9-8t-3-10q0-5 3-10t9-8l70-32 32-70q3-6 8-9t10-3q5 0 10 3t8 9l32 70 70 32q6 3 9 8t3 10q0 5-3 10t-9 8l-70 32-32 70q-3 6-8 9t-10 3q-5 0-10-3t-8-9l-32-70Z",
  diamond: "M368-630h224L486-840h-12L368-630Zm82 474v-414H105l345 414Zm60 0 345-414H510v414Zm148-474h207l-83-166q-11-20-29.5-32T711-840H554l104 210Zm-563 0h207l104-210H249q-23 0-41.5 12T178-796L95-630Z",
};

function Icon({ name, size = 20 }: { name: keyof typeof symbols; size?: number }) {
  return (
    <svg aria-hidden="true" className="inline-block align-middle" width={size} height={size}
      viewBox="0 -960 960 960" fill="currentColor">
      <path d={symbols[name]} />
    </svg>
  );
}

function Ornament() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-4 text-[#efcb8e]">
      <span className="h-px w-1/3 bg-linear-to-l from-[#efcb8e99] to-transparent" />
      <Icon name="auto_awesome" size={24} />
      <span className="h-px w-1/3 bg-linear-to-r from-[#efcb8e99] to-transparent" />
    </div>
  );
}

function Avatar({ index }: { index: number }) {
  return (
    <div className="relative mx-auto mt-12 size-36 overflow-hidden rounded-full border-2 border-[#efcb8e] shadow-[0_0_0_5px_#24182f,0_0_0_6px_#efcb8e88,0_0_48px_#db739866]">
      <div className="absolute inset-y-0 w-[300%]" style={{left: `-${index * 100}%`}}>
        <Image src="/images/conexiones.png" alt="" fill sizes="432px" />
      </div>
    </div>
  );
}
const connections = [
  ["diamond", "Dúo", "Para subir de rango juntos."],
  ["auto_awesome", "Amistad", "Para reírse hasta en las derrotas."],
  ["favorite", "Citas", "Para ver si hay química fuera del juego."],
] as const;

const questions = [
  ["¿Tengo que buscar pareja?", "Puedes venir solo a jugar. La idea es que elijas si buscas dúo, amistades, citas o una combinación."],
  ["¿Puedo probarlo sin cuenta?", "Sí. Los tres perfiles son ficticios. La demo funciona en esta página, sin registro, y se reinicia al recargar."],
  ["¿Cómo se elegirán los perfiles?", "Se tendrán en cuenta tu región, tus horarios, los roles que juegas y el tipo de conexión que buscas."],
  ["¿El rango se sincroniza con Mobile Legends?", "En la primera versión, cada persona indicará su rango y sus héroes favoritos en su perfil."],
  ["¿Cuándo podré enviar mensajes?", "Cuando el chat esté disponible, se abrirá solo si ambos se dan like. Esta demo no envía mensajes."],
];

export default function Home() {
  const [index, setIndex] = useState(0);
  const [matched, setMatched] = useState(false);
  const [name, age, rank, lane, role, bio] = players[index];

  function nextPlayer() {
    setMatched(false);
    setIndex((index + 1) % players.length);
  }

  return (
    <main className={`${uiFont.className} moba relative isolate min-h-dvh overflow-hidden text-white`}>
      <style>{`
        .moba {background:#1c152b; --gold:#efcb8e; --rose:#ff94ba}
        .moba h1 span,.moba h2 span {color:var(--rose)}
        .moba h2 {text-shadow:0 3px 16px #150d28}
        .moba .frame {
          border:1px solid #edc88a85;
          border-radius:18px;
          background:linear-gradient(140deg,#55314c99,#1b152bba 55%,#362241aa);
          box-shadow:inset 0 0 0 5px #22152a99,inset 0 0 0 6px #efcb8e22,0 12px 32px #0d081a55;
          backdrop-filter:blur(5px)
        }
        .moba a.frame:hover,.moba a.frame:focus-visible {
          border-color:var(--gold);color:white;
          box-shadow:inset 0 0 45px #ff92b828,0 0 26px #edb27233
        }
        .moba .seal {
          display:grid;place-items:center;width:76px;height:76px;
          border:1px solid var(--gold);border-radius:50%;color:var(--gold);
          background:radial-gradient(#87476588,#281932);
          box-shadow:0 0 0 5px #2d1c36,0 0 0 6px #efcb8e55,0 0 40px #f56a9677
        }
        .moba .action {background:linear-gradient(#eb477f,#b71e57);border:1px solid #ffbbbc;box-shadow:inset 0 0 0 3px #f78c9933,0 4px 0 #78173e,0 6px 22px #bd225755}
        .moba .sky {mask-image:linear-gradient(transparent,#000 7%,#000 94%,transparent)}
        .moba button {cursor:pointer;transition:transform .18s}
        .moba button:hover {transform:translateY(-3px)}
        .moba button:active {transform:translateY(2px)}
        .moba a:hover {color:#ff80aa}
        .moba section[id] {scroll-margin-top:1rem}
        @media (prefers-reduced-motion:no-preference) {html:has(.moba) {scroll-behavior:smooth}}
      `}</style>
      <div id="inicio" className="relative isolate">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[min(92vw,62dvh)] lg:h-full">
        <Image src="/images/cupido.png" alt="" fill preload sizes="100vw"
          className="object-cover object-[85%_center] lg:object-[58%_center]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#180b31a6,transparent_30%,transparent_52%,#1c152b)] lg:bg-[linear-gradient(90deg,#190a2deb,#220e39a8_26%,transparent_56%)]" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-t from-[#1c152b] to-transparent" />
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 lg:px-14">
        <div className="font-extrabold flex items-center gap-2 text-xl tracking-tight sm:text-2xl">
          <span className="text-[#ff548c]"><Icon name="favorite" size={32}/></span>
          <span>MOBA<span className="text-[#ff689a]">Dates</span></span>
        </div>
        <nav className="hidden items-center gap-6 rounded-full border border-[#efcb8e77] bg-[#230d36aa] px-6 py-3 text-sm font-bold backdrop-blur-md lg:flex">
          <a className="hidden sm:block" href="#conexiones">Conexiones</a>
          <a href="#demo">Cómo funciona</a>
          <a className="hidden sm:block" href="#preguntas">Preguntas</a>
        </nav>
        <div className="flex items-center gap-2 rounded-full bg-[#230d36bb] p-1 text-xs font-bold backdrop-blur-md sm:text-sm">
          <Suspense fallback={null}>
            <Show when="signed-out">
              <SignInButton mode="modal">
                <button className="px-2 py-2 sm:px-4">Entrar</button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="action rounded-full px-3 py-2 sm:px-5">Registrarse</button>
              </SignUpButton>
            </Show>
            <Show when="signed-in"><UserButton /></Show>
          </Suspense>
        </div>
      </header>

      <section className="mx-auto flex max-w-7xl items-center justify-center px-6 pt-[max(0px,calc(min(76vw,50dvh)-100px))] pb-14 lg:min-h-[calc(100dvh-100px)] lg:justify-start lg:px-14 lg:pt-0">
        <div className="text-center drop-shadow-[0_3px_10px_#1c152b99] lg:text-left">
          <Image
            src="/logos/mobile-legends.webp"
            alt="Mobile Legends: Bang Bang"
            width={3840}
            height={1205}
            sizes="(min-width: 1024px) 176px, 144px"
            className="mx-auto mb-6 h-auto w-36 lg:mx-0 lg:w-44"
          />
          <h1 className={`${displayFont.className} text-[min(13vw,5rem)] leading-[.94] uppercase lg:text-[min(7.7vw,6.8rem)]`}>
            Encuentra<br/>tu próximo<br/><span className="text-[#ff84b3]">dúo.</span>
          </h1>
          <p className={`${bodyFont.className} mx-auto mt-6 max-w-sm text-lg leading-relaxed text-pink-50 lg:mx-0`}>
            Conoce gente de tu región que juega a tu ritmo. Para subir de rango, hacer amigos o encontrar algo más.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 font-bold lg:justify-start">
            <a href="#demo" className="rounded-xl bg-[#ff548c] px-7 py-4 text-lg shadow-[0_5px_0_#ad2c60] transition-transform hover:-translate-y-1 hover:text-white!">
              Probar la demo &nbsp; <Icon name="arrow_forward" />
            </a>
            <a href="#conexiones" className="py-3">Ver opciones <span className="inline-block rotate-90"><Icon name="arrow_forward" /></span></a>
          </div>
        </div>
      </section>
      </div>

      <div className="relative isolate">
        <div aria-hidden="true" className="sky pointer-events-none absolute inset-0 -z-10">
          <div className="relative h-1/2 md:h-full">
            <Image src="/images/celeste.png" alt="" fill sizes="100vw" />
          </div>
          <div className="relative h-1/2 -scale-y-100 md:hidden">
            <Image src="/images/celeste.png" alt="" fill sizes="100vw" />
          </div>
        </div>
      <section id="conexiones" className="mx-auto max-w-7xl px-6 py-16 text-center lg:px-14 lg:py-24">
        <Ornament />
        <h2 className={`${displayFont.className} mt-5 text-5xl uppercase sm:text-7xl`}>¿Qué buscas <span>hoy?</span></h2>
        <p className={`${bodyFont.className} mt-4 text-purple-100`}>Elige una opción para conocer un perfil de ejemplo.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {connections.map(([icon, title, description], i) => (
            <a key={title} href="#demo" onClick={() => { setIndex(i); setMatched(false); }}
              className="frame group mx-auto flex w-full max-w-md flex-col items-center gap-4 px-6 py-10 transition motion-safe:hover:-translate-y-1">
              <span className="seal mb-3"><Icon name={icon} size={38} /></span>
              <h3 className={`${displayFont.className} text-4xl uppercase lg:text-5xl`}>{title}</h3>
              <p className={`${bodyFont.className} grow text-purple-100`}>{description}</p>
              <span className="mt-3 font-bold text-[#ffabc8]">Ver perfil <Icon name="arrow_forward" /></span>
            </a>
          ))}
        </div>
      </section>

      <Ornament />
      <section id="demo">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 lg:px-14 lg:py-28">
          <div>
            <h2 className={`${displayFont.className} text-5xl leading-none uppercase sm:text-7xl`}>De un like<br/> <span className="text-pink-300">a la partida</span></h2>
            <ol className="my-9 space-y-6">
              {[
                ["Arma tu perfil", "Cuenta qué juegas, en qué servidor y a qué hora sueles conectarte."],
                ["Elige con quién jugar", "Mira sus roles y lo que busca. Dale al corazón si te interesa o pasa al siguiente perfil."],
                ["Hagan match", "Si el like es mutuo, podrán hablar y decidir quién lleva la jungla."],
              ].map(([title, text], i) => (
                <li key={title} className="flex gap-5">
                  <span className={`${displayFont.className} text-3xl text-[#efcb8e]`}>0{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-bold">{title}</h3>
                    <p className={`${bodyFont.className} mt-1 leading-relaxed text-purple-100/85`}>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="text-sm text-pink-200">Prueba la demo. Cada like simula un match con un perfil ficticio.</p>
          </div>
          <article aria-label="Demo de perfiles" className="frame relative mx-auto w-full max-w-[370px] text-center">
            <Avatar index={index}/>
            <span className="mt-5 block text-xs font-bold uppercase tracking-widest text-[#efcb8e]">Demo · {connections[index][1]}</span>
            <div className="p-6" aria-live="polite" aria-atomic="true">
              <h2 className={`${displayFont.className} text-4xl uppercase`}>{name}, {age}</h2>
              <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs font-bold">
                <span className="rounded-lg bg-amber-300/10 px-3 py-1.5 text-amber-200"><Icon name="diamond" size={16} /> {rank}</span>
                {[lane,role,"LATAM"].map(tag => <span key={tag} className="rounded-lg bg-purple-300/10 px-3 py-1.5 text-purple-200">{tag}</span>)}
              </div>
              <p className={`${bodyFont.className} mt-4 min-h-12 text-[#d4cfe5]`}>{matched ? `¡Match con ${name}! En la app se abriría el chat para coordinar la partida.` : bio}</p>
              <div className="mt-5 flex h-14 justify-center gap-6">
                {matched ? <button className="font-bold text-pink-300" onClick={nextPlayer}>Ver otro perfil <Icon name="arrow_forward" /></button> : <>
                  <button aria-label="Pasar" className="w-14 rounded-full border border-white/25" onClick={nextPlayer}><Icon name="close" size={30} /></button>
                  <button aria-label="Dar like" className="grid w-14 place-items-center action rounded-full" onClick={() => setMatched(true)}><Icon name="favorite" size={28} /></button>
                </>}
              </div>
            </div>
          </article>
        </div>
      </section>

      <Ornament />
      <section id="preguntas" className="mx-auto max-w-3xl px-6 py-20 lg:py-28">
        <h2 className={`${displayFont.className} mb-10 text-center text-5xl uppercase sm:text-7xl`}>Preguntas <span className="text-pink-300">frecuentes</span></h2>
        {questions.map(([question, answer]) => (
          <details key={question} className="group border-b border-[#efcb8e44]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-lg font-bold sm:text-xl">
              {question}
              <span className="rotate-90 text-[#efcb8e] transition-transform group-open:-rotate-90"><Icon name="arrow_forward" size={24}/></span>
            </summary>
            <p className={`${bodyFont.className} max-w-xl pb-6 leading-relaxed text-purple-100`}>{answer}</p>
          </details>
        ))}
      </section>
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-5 border-t border-[#efcb8e44] bg-[#160f22] px-6 py-8 text-sm sm:px-[8%]">
        <span className="font-bold text-pink-300"><Icon name="favorite" /> MOBA Dates</span>
        <p className={`${bodyFont.className} text-purple-200`}>Proyecto independiente de fans de Mobile Legends: Bang Bang.</p>
        <a href="#inicio" className="font-bold">Volver arriba <span className="inline-block -rotate-90"><Icon name="arrow_forward" /></span></a>
      </footer>
    </main>
  );
}
