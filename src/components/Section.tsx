import React, { ReactNode } from "react";

type Props = {
  id?: string;
  title: string;
  children: ReactNode;
};

export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} className="section">
      <h2>{title}</h2>
      <div className="section-content">{children}</div>
    </section>
  );
}
