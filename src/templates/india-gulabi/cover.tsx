"use client";

import { useEffect, useState } from "react";
import { preload } from "react-dom";
import { IconEnvelope } from "@/components/invitation/icons";
import { useOpening } from "@/components/invitation/opening";
import { MovingImage } from "../adat/couple";
import type { CoverProps } from "../adat/theme";
import s from "./cover.module.css";

const DIR = "/templates/india-gulabi";

/**
 * Sampul India Gulabi: nama di dalam lingkaran emas berhias mawar, sepasang pengantin duduk
 * menghadap paviliun. Saat dibuka, tamu seperti berjalan masuk ke paviliun.
 */
export function GulabiCover({ script, scriptLang, scene, labels, names, guestName, animate, date, textStyle }: CoverProps) {
  preload(`${DIR}/lingkaran.webp`, { as: "image", fetchPriority: "high" });
  const { opened, open } = useOpening();
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!opened) return;
    const id = setTimeout(() => setGone(true), animate ? 1900 : 900);
    return () => clearTimeout(id);
  }, [opened, animate]);

  if (gone) return null;
  const full = textStyle === "lengkap";

  /* eslint-disable @next/next/no-img-element */
  return (
    <section className={s.cover} data-opened={opened} data-animate={animate} aria-hidden={opened}>
      <img className={s.palace} src={`${DIR}/bukit.webp`} alt="" />
      <img className={`${s.corner} ${s.cornerLeft}`} src={`${DIR}/buket-kiri.webp`} alt="" />
      <img className={`${s.corner} ${s.cornerRight}`} src={`${DIR}/buket-kanan.webp`} alt="" />

      <div className={s.scene}>
        <img className={s.pavilion} src={`${DIR}/paviliun.webp`} alt="" />
        <img className={`${s.vase} ${s.vaseLeft}`} src={`${DIR}/tokoh-kiri.webp`} alt="" />
        <img className={`${s.vase} ${s.vaseRight}`} src={`${DIR}/tokoh-kanan.webp`} alt="" />
        <div className={s.couple}>
          <MovingImage src={`${DIR}/pengantin-duduk`} active />
        </div>
      </div>

      <div className={s.ring}>
        <img className={s.ringImg} src={`${DIR}/lingkaran.webp`} alt="" />
        <div className={s.ringText} data-full={full}>
          {full && script ? (
            <p className={s.script} lang={scriptLang} dir="rtl">
              {script}
            </p>
          ) : null}
          {textStyle === "nama" ? null : <p className={s.kicker}>{full ? scene.kicker : "The Wedding Of"}</p>}
          <div className={s.names}>{names}</div>
          {full && date ? <p className={s.date}>{date}</p> : null}
        </div>
      </div>

      <div className={s.bottom}>
        <p>{labels.coverGuest}</p>
        <p className={s.guest}>{guestName ?? labels.coverGuestFallback}</p>
        <button type="button" className={s.button} onClick={open} disabled={opened}>
          <IconEnvelope /> {labels.open}
        </button>
      </div>
    </section>
  );
}
