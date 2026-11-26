"use client";

import * as Tabs from "@radix-ui/react-tabs";
import type { ComponentProps } from "react";
import { cx } from "./icis-utils";
import "./icis.css";

/** Radix tabs (keyboard, focus and ARIA handled) dressed as metal keys. */
export function IcisTabs(props: ComponentProps<typeof Tabs.Root>) {
  return <Tabs.Root {...props} />;
}

export function IcisTabsList({
  className,
  ...props
}: ComponentProps<typeof Tabs.List>) {
  return <Tabs.List {...props} className={cx("icis-tabs__list", className)} />;
}

export function IcisTabsTrigger({
  className,
  ...props
}: ComponentProps<typeof Tabs.Trigger>) {
  return (
    <Tabs.Trigger {...props} className={cx("icis-tabs__trigger", className)} />
  );
}

export function IcisTabsContent({
  className,
  ...props
}: ComponentProps<typeof Tabs.Content>) {
  return (
    <Tabs.Content {...props} className={cx("icis-tabs__content", className)} />
  );
}
