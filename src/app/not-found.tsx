import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 py-16 sm:px-6">
      <Card className="w-full max-w-md">
        <CardHeader className="items-center gap-3 text-center">
          <p className="inline-flex rounded-full bg-gold-pale px-3 py-1.5 text-xs font-semibold text-gold-ink">
            404
          </p>
          <h1 className="text-3xl leading-10 font-bold tracking-t05 text-ink sm:text-4xl sm:leading-11">
            Halaman Tidak Ditemukan
          </h1>
          <CardDescription className="text-base leading-6 text-body">
            Halaman yang Anda cari tidak tersedia atau telah dipindahkan.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center pb-10">
          <Link
            href="/"
            className={buttonVariants({ variant: "gold", size: "cta" })}
          >
            Kembali ke Beranda
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
