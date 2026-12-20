"use client";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ReactNode, ComponentPropsWithoutRef } from "react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type BaseProps = {
  text?: ReactNode;
  className?: string;
  ariaLabel?: string;
  variant?: "primary" | "secondary";
  children?: ReactNode;
};

type AnchorProps = BaseProps & {
  href: string;
  onClick?: () => void;
  type?: never;
  disabled?: never;
} & Omit<ComponentPropsWithoutRef<"a">, keyof BaseProps | "href">;

type ButtonProps = BaseProps & {
  href?: undefined;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
} & Omit<ComponentPropsWithoutRef<"button">, keyof BaseProps | "href" | "type" | "disabled">;

export type SlideArrowButtonProps = AnchorProps | ButtonProps;

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[1.1em] w-[1.1em]">
    <path d="M8 4.5v15l11-7.5z" fill="currentColor" />
  </svg>
);

const SlideArrowButton = (props: SlideArrowButtonProps) => {
  const {
    text = "Explore Platform",
    className,
    ariaLabel,
    variant = "primary",
    children,
    ...restProps
  } = props;

  const isPrimary = variant === "primary";
  const label = children ?? text;
  const labelText = typeof label === "string" ? label : undefined;

  const innerContent = (
    <div className="ml-[-3.25em] flex items-center py-[0.4em] pr-[0.4em] transition-transform duration-500 ease-[cubic-bezier(0.6,0,0,1)] motion-reduce:transition-none group-hover:translate-x-[3.65em] group-focus-visible:translate-x-[3.65em]">
      {/* Left Arrow Box: Coloured arrow that enters from the left on hover */}
      <div
        aria-hidden="true"
        className={cn(
          "flex h-[3.25em] w-[3.25em] flex-none items-center justify-center rounded-[calc(var(--radius-button)-0.25rem)] transition-colors",
          isPrimary ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"
        )}
      >
        <Arrow />
      </div>

      {/* Button Text / Content */}
      <div className="m-0 px-[1.6em] text-[1em] font-medium font-[family-name:var(--font-body)] leading-none whitespace-nowrap flex items-center gap-2">
        {label}
      </div>

      {/* Right Arrow Box: White arrow that leaves on the right on hover */}
      <div
        aria-hidden="true"
        className="flex h-[3.25em] w-[3.25em] flex-none items-center justify-center rounded-[calc(var(--radius-button)-0.25rem)] bg-white text-slate-800 shadow-xs border border-slate-200/60"
      >
        <Arrow />
      </div>
    </div>
  );

  const sharedClassName = cn(
    "group inline-flex cursor-pointer overflow-hidden rounded-[var(--radius-button)] font-medium font-[family-name:var(--font-body)] no-underline outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed",
    isPrimary
      ? "bg-primary text-primary-foreground shadow-md shadow-sky-500/20 hover:bg-sky-700"
      : "bg-secondary border border-border text-secondary-foreground hover:bg-secondary/80 hover:border-primary/40",
    className
  );

  if ("href" in restProps && restProps.href) {
    const { href, onClick, ...aProps } = restProps as AnchorProps;
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel ?? labelText}
        className={sharedClassName}
        {...aProps}
      >
        {innerContent}
      </a>
    );
  }

  const { type = "button", disabled, onClick, ...bProps } = restProps as ButtonProps;
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel ?? labelText}
      className={sharedClassName}
      {...bProps}
    >
      {innerContent}
    </button>
  );
};

export default SlideArrowButton;
