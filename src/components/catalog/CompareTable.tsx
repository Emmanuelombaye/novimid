import Link from "next/link";
import type { Family } from "@/lib/offers";
import { IntakeLink } from "../IntakeLink";
import { Price } from "./Price";

/** Every option VCO lists, side by side. */
export function CompareTable({ families }: { families: Family[] }) {
  const rows = families.flatMap((f) => f.variants.map((v) => ({ f, v })));
  if (!rows.length) return null;
  return (
    <div className="overflow-hidden rounded-[20px] border-[0.5px] border-mist bg-white">
      {/* Desktop table */}
      <table className="hidden w-full text-left text-[14px] md:table">
        <thead className="bg-cloud text-[11px] tracking-[0.12em] text-sage-mid uppercase">
          <tr>
            <th className="px-6 py-4 font-normal">Program</th>
            <th className="px-6 py-4 font-normal">Option</th>
            <th className="px-6 py-4 font-normal">Price if prescribed</th>
            <th className="px-6 py-4 font-normal">Video visit</th>
            <th className="px-6 py-4" />
          </tr>
        </thead>
        <tbody className="divide-y-[0.5px] divide-mist">
          {rows.map(({ f, v }) => (
            <tr key={v.slug} className="transition-colors hover:bg-cloud/50">
              <td className="px-6 py-4 text-midnight">{f.name}</td>
              <td className="px-6 py-4 text-forest">{f.variants.length > 1 ? v.label : "—"}</td>
              <td className="px-6 py-4">
                <Price offer={v} />
              </td>
              <td className="px-6 py-4 text-forest">{v.video ? "Included" : "Not required"}</td>
              <td className="px-6 py-4">
                <div className="flex items-center justify-end gap-2">
                  <Link
                    href={`/treatments/${v.slug}`}
                    className="inline-flex h-9 items-center rounded-full border-[0.5px] border-midnight/30 px-4 text-[13px] text-midnight hover:border-midnight"
                  >
                    Details
                  </Link>
                  <IntakeLink
                    offer={v}
                    className="inline-flex h-9 items-center rounded-full bg-midnight px-4 text-[13px] text-white hover:bg-sage"
                  >
                    Start
                  </IntakeLink>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile list */}
      <ul className="divide-y-[0.5px] divide-mist md:hidden">
        {rows.map(({ f, v }) => (
          <li key={v.slug} className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[15px] text-midnight">{f.name}</p>
                {f.variants.length > 1 ? <p className="text-[13px] text-forest">{v.label}</p> : null}
              </div>
              <Price offer={v} className="text-right text-[14px]" />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link
                href={`/treatments/${v.slug}`}
                className="inline-flex h-10 items-center justify-center rounded-full border-[0.5px] border-midnight/30 text-[13px] text-midnight"
              >
                Details
              </Link>
              <IntakeLink
                offer={v}
                className="inline-flex h-10 items-center justify-center rounded-full bg-midnight text-[13px] text-white"
              >
                Start
              </IntakeLink>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
