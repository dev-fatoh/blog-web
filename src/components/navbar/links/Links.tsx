"use client"
import Link from "next/link";
import style from "./links.module.css"
import { usePathname } from "next/navigation";
import { LinksType } from "@/types/type";
export default function Links({ path, title }: LinksType) {
  const pathName = usePathname()
  const isActive = pathName === path
  return (
    <Link className={`${style.link} ${isActive && style.active}`} href={path} aria-current={isActive ? "page" : undefined}>{title}</Link>
  )
}

