---
title: "Wrapping up my studies with zero-knowledge"
subtitle: "Finishing my MSc at the University of Twente with a thesis on zero-knowledge data quality proofs for secure multi-party computation."
slug: "master-graduation"
draft: false
featured: true
date: 2026-09-25
images:
  header:
    src: "/img/posts/master-graduation/presenting.jpg"
    alt: "Koen pointing at the challenge and proof slide during his thesis defense"
    caption: "Explaining the challenge and proof step during my defense"
  content:
    src: "/img/posts/master-graduation/signing.jpg"
    alt: "Koen signing a document under the title slide of his thesis presentation"
    caption: "Defense day, September 25, 2026"
---

On September 25, 2026 I finished my MSc in Computer Science (specializing in Cybersecurity) at the [University of Twente](https://www.utwente.nl/), in collaboration with [TNO](https://www.tno.nl/en/). The title: *Auditable Data Quality Proofs for Secure Multi-Party Computation*. The paper, code, and benchmarks are on GitHub: [koenjdejong/zk-data-quality](https://github.com/koenjdejong/zk-data-quality).

### Garbage in, garbage out

Secure Multi-Party Computation (MPC) lets organizations compute a joint result over private inputs without showing those inputs to each other. TNO's running example is truck dispatching: one in five kilometers driven by a European truck is empty. Operators could cut that by planning together, if only they didn't have to show customers, prices, or schedules to their competitors.

There's a catch, though. MPC computes the agreed function correctly over whatever inputs it gets, but it has no idea whether those inputs are complete or valid. And since they are secret-shared, nobody can take a peek either.

*The computation was always correct. Now the inputs can be too.*

### Making the data prove itself

I built a way for each party to prove, with a zero-knowledge proof, that its data meets the quality rules everyone agreed on, without showing the data itself. An outside auditor can check those proofs afterwards. In the benchmarks, a single party can prove more than 10,000 records within ten minutes.

For all the details, [read the paper](https://github.com/koenjdejong/zk-data-quality/blob/main/Research_Project_Koen_de_Jong.pdf). It covers how the proofs are tied to the MPC inputs, which data quality rules can be proven, and how three proof systems compare in the benchmarks.

Thanks to my supervisors at the UT and TNO for their guidance, feedback, and all the good discussions along the way.
