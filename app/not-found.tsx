import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 px-4 pt-17.5 text-center">
      <p
        className=" text-6xl leading-none font-black text-accent italic lg:texo-7x1
      "
      >
        404
      </p>
      <h1 className="text-3xl leading-tight font-extrabold lg-text-5xl">
        찾을 수 없는 작업이에요
      </h1>
      <p className="text-base leading-tight text-muted-forground lg:text-lg">
        주소가 바뀌었거나 아직 올리지 않은 작업일 수 있어요.
      </p>

      <Link
        href="/works"
        className="mt-4 flex h-14 w-full max-w-md items-center justify-center
      rounded-sm bg-foreground/85 text-base text-background hover:bg-foreground lg:text-lg font-semibold"
      >
        전체 작업 보기
      </Link>
    </div>
  );
}
