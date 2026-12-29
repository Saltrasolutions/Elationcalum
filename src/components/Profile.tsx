import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import portrait from "@/assets/portrait.jpg";
import { site } from "@/content/site";

export function Profile() {
  return (
    <section aria-labelledby="calum" className="light overflow-hidden bg-pale pb-20 pt-16 text-coal lg:pb-36 lg:pt-28">
      <div className="wrap">
        <h2 id="calum" className="display relative z-10 !normal-case text-[33vw] !leading-[.8] lg:whitespace-nowrap lg:text-[min(18.7vw,330px)]"><span className="max-lg:block">CALUM</span> <span className="max-lg:block">McNEILL</span></h2>
        <div className="grid gap-x-[5vw] gap-y-10 lg:grid-cols-12">
          <div className="photo relative mt-5 aspect-[4/5] max-lg:-mr-[max(22px,4vw)] max-lg:ml-[12vw] lg:order-2 lg:col-span-6 lg:-mt-[3.2vw]"><Image src={portrait} alt="Calum McNeill, arms folded, on the gym floor at Elation Fitness Training" fill sizes="(min-width:1024px) 46vw, 88vw" className="object-cover object-bottom" /></div>
          <div className="flex flex-col justify-between gap-12 lg:col-span-6 lg:pt-14">
            <div>
              <p className="lead font-semibold">Personal trainer at {site.gym}, Glasgow</p>
              <p className="say rise mt-6">I help people build strength, improve their fitness and discover what they’re truly capable of.</p>
            </div>
            <div>
              <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                <div className="border-t-2 border-coal pt-4"><dt className="display d-md">Philosophy</dt><dd className="mt-4">I like to make people realise what they are capable of, because usually people can do a lot more than they think.</dd></div>
                <div className="border-t-2 border-coal pt-4"><dt className="display d-md">Approach</dt><dd className="mt-4">I’ve trained all kinds of people, and I’ve always been able to work with what’s best for each individual.</dd></div>
              </dl>
              <Link href="/about" className="btn btn-blue mt-10">Get to know me<ArrowRight size={19} aria-hidden /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
