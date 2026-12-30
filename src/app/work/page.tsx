"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/common";
import { Heading, Text } from "@/components/feature";
import { workPage } from "@/data/work";

export default function WorkPage() {
  const [activeDemo, setActiveDemo] = useState<string>(
    workPage.demos[0]?.id ?? ""
  );

  return (
    <>
      <div className='wash-left'>
        <Container className='main'>
          <section className='hubHero'>
            <Text className='eyebrow'>{workPage.hero.eyebrow}</Text>
            <Heading className='h1p' level={1}>
              {workPage.hero.headingLead} <em>{workPage.hero.headingAccent}</em>
            </Heading>
            <Text className='lead'>{workPage.hero.lead}</Text>
          </section>
        </Container>
      </div>

      <section className='sec'>
        <Container className='main'>
          <article className='workCard'>
            <Text className='eyebrow'>{workPage.client.eyebrow}</Text>
            <Heading className='h2' level={2}>
              {workPage.client.title}
            </Heading>
            <ul>
              {workPage.client.scope.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className='workCard__status'>{workPage.client.status}</p>
          </article>
        </Container>
      </section>

      <section className='sec'>
        <Container className='main'>
          <Heading className='h2' level={2}>
            Private Demo Suite
          </Heading>
          <div className='demoToggle' role='tablist' aria-label='Demo cards'>
            {workPage.demos.map(demo => (
              <button
                key={demo.id}
                type='button'
                role='tab'
                aria-selected={activeDemo === demo.id}
                className={activeDemo === demo.id ? "is-active" : undefined}
                onClick={() => setActiveDemo(demo.id)}
              >
                {demo.enabled
                  ? demo.title
                  : `${demo.title} [Waitlist / By Request]`}
              </button>
            ))}
          </div>
          {workPage.demos.map(demo =>
            activeDemo === demo.id ? (
              <article key={demo.id} className='workCard'>
                <Heading className='h3' level={3}>
                  {demo.title}
                </Heading>
                <p>
                  {demo.enabled
                    ? "Available as a live 20-minute private walkthrough."
                    : "Waitlist / by request until the walkthrough is stable."}
                </p>
                <Link href='/demo' className='btn btn--pill'>
                  {demo.enabled ? "Request this demo" : "Join the waitlist"}
                </Link>
              </article>
            ) : null
          )}
        </Container>
      </section>

      <section className='sec'>
        <Container className='main'>
          <div className='servicesClose__card'>
            <Heading className='h2' level={2}>
              {workPage.founding.heading}
            </Heading>
            <p>{workPage.founding.lead}</p>
            <Link href={workPage.founding.cta.to} className='btn btn--pill'>
              {workPage.founding.cta.label}
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
