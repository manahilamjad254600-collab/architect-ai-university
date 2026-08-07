"use client";

import Image from "next/image";
import EnrollButton from "./EnrollButton";
import Link from "next/link";
import {
Clock,
Star,
User,
Users,
} from "lucide-react";

interface CourseCardProps {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  instructor: string;
  rating: number;
  students: number;
}

export default function CourseCard({
  id,
  slug,
  title,
  description,
  image,
  category,
  level,
  duration,
  instructor,
  rating,
  students,
}: CourseCardProps) {
  const levelColor = {
    Beginner:
      "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    Intermediate:
      "bg-blue-500/20 text-blue-400 border-blue-500/30",
    Advanced:
      "bg-purple-500/20 text-purple-400 border-purple-500/30",
  };

  return (
    <div className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/50 hover:shadow-cyan-500/20">

      <Link href={`/programs/${slug}`}>

        <div className="relative h-60 overflow-hidden">

          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition duration-500 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent" />

          <div className="absolute left-5 top-5">
            <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-semibold text-cyan-300 backdrop-blur">
              {category}
            </span>
          </div>

        </div>

      </Link>

      <div className="space-y-4 p-6">

        <h3 className="text-2xl font-bold text-white transition group-hover:text-cyan-400">
          {title}
        </h3>

        <p className="line-clamp-3 text-sm leading-6 text-slate-400">
          {description}
        </p>

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-2">

            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />

            <span className="font-semibold text-white">
              {rating.toFixed(1)}
            </span>

          </div>

          <div className="flex items-center gap-2 text-slate-400">

            <Users className="h-4 w-4" />

            <span>{students.toLocaleString()}</span>

          </div>

        </div>

        <div className="flex items-center gap-2 text-slate-300">

          <User className="h-4 w-4 text-cyan-400" />

          <span>{instructor}</span>

        </div>

        <div className="flex items-center justify-between">

          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${levelColor[level]}`}
          >
            {level}
          </span>

          <div className="flex items-center gap-2 text-slate-400">

            <Clock className="h-4 w-4" />

            <span>{duration}</span>

          </div>

        </div>

        <EnrollButton courseId={id} />

      </div>

    </div>
  );
}