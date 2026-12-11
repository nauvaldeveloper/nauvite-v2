import { mediaUrl } from "@/lib/invitation/format";
import type { PublicInvitation } from "@/lib/invitation/public";
import s from "./partner-credit.module.css";

/**
 * "Dipersembahkan oleh ..." di akhir undangan klien mitra, dengan logo mitra kalau ada.
 * Logo tampil bulat seperti foto profil, dengan garis tipis mengikuti warna teks tema.
 */
export function PartnerCredit({ partner, className }: { partner: PublicInvitation["partner"]; className?: string }) {
  if (!partner?.name) return null;
  const logo = partner.logo ? (
    <span className={s.logo}>
      <img className={s.logoImg} src={mediaUrl(partner.logo)} alt="" loading="lazy" />
    </span>
  ) : null;
  return (
    <p className={`${s.credit} ${className ?? ""}`}>
      {partner.url ? (
        <a href={partner.url} target="_blank" rel="noreferrer" className={s.link}>
          {logo}
          <span>
            Dipersembahkan oleh <span className={s.name}>{partner.name}</span>
          </span>
        </a>
      ) : (
        <span className={s.link}>
          {logo}
          <span>
            Dipersembahkan oleh <span className={s.name}>{partner.name}</span>
          </span>
        </span>
      )}
    </p>
  );
}
