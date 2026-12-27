"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { ExternalLink, Database, Cpu, Activity, ShieldCheck, Github, BrainCircuit, Terminal, Server, Layers, Cloud } from "lucide-react";

export default function Projects() {
  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Hero Banner */}
      <section className="relative h-[45vh] flex flex-col justify-center items-center text-center px-4 mt-12 z-10">
        <motion.div
          className="absolute inset-0 bg-accent-cyan/10 rounded-[100%] blur-[120px] pointer-events-none -translate-x-1/4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        />
        <motion.div
          className="absolute inset-0 bg-accent-violet/10 rounded-[100%] blur-[120px] pointer-events-none translate-x-1/4 translate-y-1/4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.2 }}
        />
        
        <motion.h1 
          className="text-4xl md:text-5xl lg:text-7xl font-mono font-bold tracking-tighter mb-4 text-glow-cyan text-white"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          /projects & intellectual-property
        </motion.h1>
        
        <motion.p
          className="text-lg md:text-xl text-white/50 italic max-w-xl"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          "Architecting robust infrastructure from concept to patent to production."
        </motion.p>
      </section>

      {/* Evidence note */}
      <section className="container mx-auto px-6 pt-4 relative z-10">
        <div className="bg-white/5 border border-white/10 rounded-xl p-5 text-sm text-white/60 leading-relaxed">
          <span className="font-mono text-accent-cyan text-xs tracking-wider uppercase block mb-2">How to read this page</span>
          Some numbers below come from experiments run on a local server inside a VM
          under controlled conditions. They are reproducible in that setup and remain
          a valid record of that work. They are <strong className="text-white/80">not</strong> claims about
          the current hosted service, which runs through a gateway with tenant auth,
          rate limits and per-request credit metering. Current verified evidence:
          <a className="text-accent-cyan hover:underline" href="https://eschaton.theeducode.com/proof" target="_blank" rel="noopener noreferrer"> /proof</a>.
          Scoped trial key:
          <a className="text-accent-cyan hover:underline" href="https://eschaton.theeducode.com/trial" target="_blank" rel="noopener noreferrer"> /trial</a>.
        </div>
      </section>

      {/* Patent Section */}
      <section className="container mx-auto px-6 py-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <GlassCard className="p-0 overflow-hidden border-accent-amber/40 shadow-[0_0_30px_rgba(245,158,11,0.15)] group" hoverEffect glowColor="amber">
            {/* Header Badge */}
            <div className="bg-space-800/80 border-b border-accent-amber/20 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-accent-amber/5 to-transparent pointer-events-none"></div>
              <div className="flex items-center gap-3">
                <span className="p-2 bg-accent-amber/20 text-accent-amber rounded-lg">
                  <ShieldCheck size={24} />
                </span>
                <div>
                  <div className="text-accent-amber font-mono text-sm tracking-wider font-bold">🏛️ PUBLISHED PATENT — Indian Patent Office</div>
                  <div className="text-white/60 text-xs font-mono mt-1">Application No: 202511089783</div>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-md font-mono text-sm text-white/80 shrink-0">
                Oct 2025 (Published)
              </div>
            </div>

            <div className="p-8 lg:p-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white group-hover:text-accent-amber transition-colors">
                AI-Powered Real-Time System Monitoring and Optimization Platform
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-6 text-white/70 leading-relaxed">
                  <p>
                    This patented system addresses the critical challenge of real-time server health monitoring in high-throughput computing environments. Traditional monitoring relies on static alert thresholds and post-mortem log review, leaving systems vulnerable to cascading micro-outages and silent memory leaks.
                  </p>
                  <p>
                    Our architecture integrates continuous OS-level metric telemetry with machine learning models: <strong>Isolation Forest</strong> for multi-dimensional anomaly detection and <strong>K-Nearest Neighbors (KNN)</strong> for workload pattern classification. Telemetry covers kernel thread counts, CPU usage spikes, memory allocations, disk I/O latency, and socket saturation.
                  </p>
                  <p>
                    The intelligent resource optimizer proactively flags aberrant compute patterns before downtime occurs. The figures reported in the patent study were observed on the tested workload; they are research observations, not hosted-service guarantees.
                  </p>
                  
                  <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2 text-xs font-mono text-accent-amber/80">
                    <span className="px-2 py-1 bg-white/5 rounded-md border border-white/5">Python</span>
                    <span className="px-2 py-1 bg-white/5 rounded-md border border-white/5">Scikit-learn</span>
                    <span className="px-2 py-1 bg-white/5 rounded-md border border-white/5">Isolation Forest</span>
                    <span className="px-2 py-1 bg-white/5 rounded-md border border-white/5">KNN</span>
                    <span className="px-2 py-1 bg-white/5 rounded-md border border-white/5">Streamlit</span>
                    <span className="px-2 py-1 bg-white/5 rounded-md border border-white/5">OS Metrics</span>
                  </div>
                </div>

                <div className="flex flex-col justify-between">
                  {/* Styled Mock Dashboard Concept */}
                  <div className="bg-space-900 border border-white/10 rounded-xl p-4 overflow-hidden shadow-2xl relative mb-8 flex-grow flex flex-col">
                    <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
                      <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                      <div className="ml-2 font-mono text-xs text-white/30">system_monitor_v2.0 // patent_id:202511089783</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 flex-grow opacity-80">
                      <div className="bg-white/5 rounded p-3 flex flex-col justify-end">
                        <div className="text-xs text-white/40 mb-1">CPU Anomaly Score</div>
                        <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-accent-cyan w-[15%]"></div>
                        </div>
                      </div>
                      <div className="bg-white/5 border border-accent-amber/30 rounded p-3 flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute inset-0 bg-accent-amber/10 animate-pulse"></div>
                        <div className="text-xs text-accent-amber z-10">Memory Leak Proactively Identified</div>
                        <div className="text-right text-lg font-mono text-accent-amber font-bold z-10">0.982</div>
                      </div>
                      <div className="col-span-2 bg-white/5 rounded p-3 h-24 relative overflow-hidden">
                        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/20"></div>
                        <svg className="w-full h-full opacity-50 absolute bottom-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                          <polyline points="0,80 20,70 40,85 60,40 80,90 100,20" fill="none" stroke="var(--color-accent-amber)" strokeWidth="2" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Impact Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                      <div className="text-2xl font-mono font-bold text-accent-amber mb-1">Patent</div>
                      <div className="text-xs text-white/60">Published study 202511089783</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                      <div className="text-2xl font-mono font-bold text-accent-amber mb-1">IF + KNN</div>
                      <div className="text-xs text-white/60">Anomaly detection models</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </section>

      {/* Production Platforms Section */}
      <section className="container mx-auto px-6 py-12 relative z-10">
        <motion.h2 
          className="text-2xl font-bold mb-8 flex items-center gap-3 text-white"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <Server className="text-accent-cyan" />
          Production Engineering Systems
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Project: Nephis */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="col-span-1 md:col-span-2"
          >
            <GlassCard glowColor="cyan" hoverEffect className="p-8 h-full flex flex-col justify-between border-accent-cyan/30">
              <div>
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20">
                      <Cpu size={22} />
                    </div>
                    <span className="text-xs font-mono text-accent-cyan bg-accent-cyan/10 px-2 py-1 rounded border border-accent-cyan/20">Live Sovereign Fabric</span>
                  </div>
                  <div className="flex gap-2">
                    <a href="https://pypi.org/project/nephis/" target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-accent-cyan hover:underline bg-white/5 px-2 py-1 rounded border border-white/10 flex items-center gap-1">
                      📦 PyPI v1.0.0
                    </a>
                    <a href="https://nephis.theeducode.com" target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-white/70 hover:text-white bg-white/5 px-2 py-1 rounded border border-white/10 flex items-center gap-1">
                      🌐 nephis.theeducode.com
                    </a>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Nephis: APAC Cloud Compute &amp; Zero-Copy DB Platform</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Architected Nephis, a self-hostable execution substrate that consolidates three engines: Eschaton for Judge0-compatible grading, Thanaton for Firecracker microVM labs, and Mnemon-DB for PostgreSQL branching. Verified runtimes: C, C++, Java, Python and JavaScript. Verified engines: PostgreSQL 16, MySQL, MongoDB, Redis, SQLite and Qdrant. Full-stack labs are a design-partner preview, not a hosted SLA.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 bg-white/5 p-4 rounded-xl border border-white/5 font-mono">
                  <div>
                    <span className="text-xl font-bold text-accent-cyan">5</span>
                    <p className="text-xs text-white/50">Verified languages</p>
                  </div>
                  <div>
                    <span className="text-xl font-bold text-accent-cyan">6</span>
                    <p className="text-xs text-white/50">Verified DB engines</p>
                  </div>
                  <div>
                    <span className="text-xl font-bold text-accent-cyan">10/10</span>
                    <p className="text-xs text-white/50">Live selfcheck</p>
                  </div>
                  <div>
                    <span className="text-xl font-bold text-accent-cyan">Preview</span>
                    <p className="text-xs text-white/50">Full-stack labs</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-mono text-white/40 pt-4 border-t border-white/10">
                <span className="px-2 py-0.5 bg-black/40 rounded">Go (Golang)</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">Rust</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">Firecracker KVM</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">PostgreSQL 16 Reflink</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">Docker Layer Streaming</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">Model Context Protocol (MCP)</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">Self-hostable</span>
              </div>
            </GlassCard>
          </motion.div>

          {/* Project: Eschaton */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard glowColor="cyan" hoverEffect className="p-8 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-lg bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20">
                    <Terminal size={22} />
                  </div>
                  <span className="text-xs font-mono text-accent-cyan bg-accent-cyan/10 px-2 py-1 rounded">Judge0-compatible /v1/submissions</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Eschaton: Parallel Execution &amp; Void Speed Testing</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Eschaton is a Judge0-compatible grading API: existing clients change one URL and keep their frontend and scoring logic. Verified C, C++, Java, Python and JavaScript execution, Valgrind/ASan, per-test-case results and a preflight verdict. Benchmark figures from local-VM experiments are historical, not hosted-service claims — see the evidence note above.
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6 bg-white/5 p-4 rounded-xl border border-white/5 font-mono">
                  <div>
                    <span className="text-xl font-bold text-accent-cyan">status_id 3</span>
                    <p className="text-xs text-white/50">Accepted verdict verified</p>
                  </div>
                  <div>
                    <span className="text-xl font-bold text-accent-cyan">Valgrind</span>
                    <p className="text-xs text-white/50">Sanitizer suites</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-mono text-white/40 pt-4 border-t border-white/10">
                <span className="px-2 py-0.5 bg-black/40 rounded">Go (Golang)</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">Judge0 Drop-In</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">Void Speed Testing</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">CPU Cycle Profiling</span>
              </div>
            </GlassCard>
          </motion.div>

          {/* Project: Judge0 Production AWS Edition */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlassCard glowColor="amber" hoverEffect className="p-8 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-lg bg-accent-amber/10 text-accent-amber border border-accent-amber/20">
                    <Server size={22} />
                  </div>
                  <span className="text-xs font-mono text-accent-amber bg-accent-amber/10 px-2 py-1 rounded">Docker Hub distribution</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Judge0 Production AWS &amp; MySQL Edition</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Published a custom distribution (<code>mrdeo123/judge0-extra-ce</code>) on Docker Hub. Rebuilt runtime images to embed MySQL JDBC connectors, modernized language toolchains, and deployed across AWS EC2 Auto Scaling with Redis queue decoupling.
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6 bg-white/5 p-4 rounded-xl border border-white/5 font-mono">
                  <div>
                    <span className="text-xl font-bold text-accent-amber">MySQL</span>
                    <p className="text-xs text-white/50">JDBC connector embedded</p>
                  </div>
                  <div>
                    <span className="text-xl font-bold text-accent-amber">ASG</span>
                    <p className="text-xs text-white/50">EC2 auto scaling</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-mono text-white/40 pt-4 border-t border-white/10">
                <span className="px-2 py-0.5 bg-black/40 rounded">Docker</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">AWS EC2</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">Redis</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">MySQL JDBC</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">ASG &amp; ALB</span>
              </div>
            </GlassCard>
          </motion.div>

          {/* Project: Self-Hosted Supabase Alternative */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="col-span-1 md:col-span-2"
          >
            <GlassCard glowColor="violet" hoverEffect className="p-8 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-lg bg-accent-violet/10 text-accent-violet border border-accent-violet/20">
                    <Database size={22} />
                  </div>
                  <span className="text-xs font-mono text-accent-violet bg-accent-violet/10 px-2 py-1 rounded">Cloud Cost Optimization</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Self-Hosted Backend &amp; Storage Platform</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Architected a self-hosted backend platform to reduce cloud vendor lock-in. Routed Supabase PostgREST workloads into Amazon Aurora and migrated unstructured asset storage to Backblaze B2 via secure SSH tunneling, preserving the existing REST contract.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 bg-white/5 p-4 rounded-xl border border-white/5 font-mono">
                  <div>
                    <span className="text-xl font-bold text-accent-violet">B2</span>
                    <p className="text-xs text-white/50">Object storage</p>
                  </div>
                  <div>
                    <span className="text-xl font-bold text-accent-violet">REST</span>
                    <p className="text-xs text-white/50">Contract preserved</p>
                  </div>
                  <div>
                    <span className="text-xl font-bold text-accent-violet">Zero</span>
                    <p className="text-xs text-white/50">Vendor Lock-in</p>
                  </div>
                  <div>
                    <span className="text-xl font-bold text-accent-violet">Aurora</span>
                    <p className="text-xs text-white/50">PostgreSQL Engine</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-mono text-white/40 pt-4 border-t border-white/10">
                <span className="px-2 py-0.5 bg-black/40 rounded">Amazon Aurora</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">Backblaze B2</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">Supabase REST</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">SSH Tunneling</span>
              </div>
            </GlassCard>
          </motion.div>

          {/* Project: Algions Cloud E-Commerce Microservice */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="col-span-1 md:col-span-2"
          >
            <GlassCard glowColor="cyan" hoverEffect className="p-8 h-full flex flex-col justify-between border-accent-cyan/30">
              <div>
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20">
                      <Cloud size={22} />
                    </div>
                    <span className="text-xs font-mono text-accent-cyan bg-accent-cyan/10 px-2 py-1 rounded border border-accent-cyan/20">Cloud Deployment &amp; CI/CD</span>
                  </div>
                  <div className="flex gap-2">
                    <a href="https://github.com/mohitrajdeo/algions-cloud-ecommerce-platform" target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-accent-cyan hover:underline bg-white/5 px-2 py-1 rounded border border-white/10 flex items-center gap-1">
                      📦 GitHub Repo
                    </a>
                    <a href="https://al-ecommerce.mohitrajdeo.in/dashboard" target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-white/70 hover:text-white bg-white/5 px-2 py-1 rounded border border-white/10 flex items-center gap-1">
                      🌐 Live Operations Console
                    </a>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Cloud Deployment &amp; CI/CD: E-Commerce Platform</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Engineered and deployed an idempotent, observable e-commerce microservice featuring strictly idempotent order checkout (zero double-deductions), transactional negative inventory locking, automated administrative audit logging, Prometheus exposition metrics (<code>/metrics</code>), Nginx reverse proxy with TLS termination, and automated chaos self-healing verification drills.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 bg-white/5 p-4 rounded-xl border border-white/5 font-mono">
                  <div>
                    <span className="text-xl font-bold text-accent-cyan">0%</span>
                    <p className="text-xs text-white/50">Duplicate Orders</p>
                  </div>
                  <div>
                    <span className="text-xl font-bold text-accent-cyan">409</span>
                    <p className="text-xs text-white/50">Negative Stock Lock</p>
                  </div>
                  <div>
                    <span className="text-xl font-bold text-accent-cyan">9/9</span>
                    <p className="text-xs text-white/50">Automated CI Tests</p>
                  </div>
                  <div>
                    <span className="text-xl font-bold text-accent-cyan">TLS 1.3</span>
                    <p className="text-xs text-white/50">Nginx Reverse Proxy</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-mono text-white/40 pt-4 border-t border-white/10">
                <span className="px-2 py-0.5 bg-black/40 rounded">Node.js 20 Non-Root</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">Docker Compose</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">PostgreSQL 16</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">Nginx SSL</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">Prometheus Telemetry</span>
                <span className="px-2 py-0.5 bg-black/40 rounded">Chaos Testing</span>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* Autonomous CI/CD & Deployment Infrastructure Section */}
      <section className="container mx-auto px-6 py-12 relative z-10">
        <motion.h2 
          className="text-2xl font-bold mb-8 flex items-center gap-3 text-white"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <Terminal className="text-accent-cyan" />
          Autonomous CI/CD &amp; Deployment Infrastructure
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <GlassCard glowColor="cyan" hoverEffect className="p-8 lg:p-10 border-accent-cyan/30">
            <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-8">
              <div>
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="text-2xl font-bold text-white">Launchpad: Autonomous Container Deployment Platform</h3>
                  <a
                    href="https://github.com/mohitrajdeo/acko-mohit-devops"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-cyan/10 hover:bg-accent-cyan/20 text-accent-cyan text-xs font-mono border border-accent-cyan/30 transition-colors"
                  >
                    <Github size={13} />
                    <span>mohitrajdeo/acko-mohit-devops</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
                <div className="text-sm font-mono text-accent-cyan mb-6">Nov 2026 • 40 Production Commits • ACKO DevOps Buildathon</div>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-accent-cyan/10 text-accent-cyan rounded-full text-xs font-semibold uppercase tracking-wider border border-accent-cyan/20">Self-Healing CI/CD</span>
                  <span className="px-3 py-1 bg-accent-amber/10 text-accent-amber rounded-full text-xs font-semibold uppercase tracking-wider border border-accent-amber/20">Auto-Rollback &lt;4s</span>
                  <span className="px-3 py-1 bg-accent-violet/10 text-accent-violet rounded-full text-xs font-semibold uppercase tracking-wider border border-accent-violet/20">DORA Telemetry</span>
                  <span className="px-3 py-1 bg-white/5 text-white/70 rounded-full text-xs font-semibold uppercase tracking-wider border border-white/10">Multi-Team Isolation</span>
                </div>
              </div>

              <div className="lg:w-1/3 w-full bg-space-900 border border-white/10 rounded-xl p-5 text-sm">
                <h4 className="font-bold mb-3 text-white/80 border-b border-white/10 pb-2">Delivery Metrics</h4>
                <ul className="space-y-3 font-mono text-xs">
                  <li className="flex justify-between items-center">
                    <span className="text-white/90">Mean Time to Recovery (MTTR)</span>
                    <span className="text-accent-cyan font-bold text-right">0.4 min (&lt;4s auto)</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-white/90">Deployment Throughput</span>
                    <span className="text-accent-amber font-bold text-right">42 deploys/day</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-white/90">Lead Time for Changes</span>
                    <span className="text-accent-violet font-bold text-right">0.5 min</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-white/90">Repository Activity</span>
                    <span className="text-white font-bold text-right">40 Verified Commits</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-white/70 leading-relaxed mb-10 space-y-4">
              <p>
                Microservice rollouts in high-velocity teams face critical failure modes: broken environment variables, startup crashes causing outages, and manual rollbacks that take minutes or hours. Launchpad solves this with an autonomous control plane that orchestrates zero-downtime blue/green Docker deployments with automated self-healing.
              </p>
              <p>
                The platform features a 3-probe health check gate that instantly detects <code className="text-accent-cyan">startup_unreachable</code>, <code className="text-accent-cyan">never_started</code>, or crash-looping containers, rolling back traffic to the previous healthy image in under 4 seconds. It enforces strict team workspace isolation (team1 vs team2), concurrency deployment queue locks, per-release environment variable snapshotting, and real-time DORA telemetry calculation.
              </p>
            </div>

            {/* Architecture Flow Diagram */}
            <div className="bg-space-800/50 rounded-lg p-6 overflow-x-auto border border-white/10">
              <div className="min-w-[700px] flex items-center justify-between font-mono text-xs text-white/80">
                <div className="flex flex-col items-center gap-2">
                  <Server size={24} className="text-white/50" />
                  <span>Private Registry</span>
                  <span className="text-[10px] text-white/40">registry:2</span>
                </div>
                <div className="h-[2px] w-12 bg-white/20 relative"><div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 border-l-4 border-t-4 border-b-4 border-l-white/50 border-t-transparent border-b-transparent"></div></div>
                <div className="flex flex-col items-center gap-2 p-3 bg-white/5 rounded border border-white/10">
                  <Layers size={24} className="text-accent-violet" />
                  <span>Queue Lock</span>
                  <span className="text-[10px] text-white/40">Concurrency Safe</span>
                </div>
                <div className="h-[2px] w-12 bg-white/20 relative"><div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 border-l-4 border-t-4 border-b-4 border-l-white/50 border-t-transparent border-b-transparent"></div></div>
                <div className="flex flex-col items-center gap-2 p-4 bg-accent-cyan/10 rounded-xl border border-accent-cyan/30 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                  <Terminal size={28} className="text-accent-cyan" />
                  <span className="font-bold text-accent-cyan">Launchpad Engine</span>
                  <span className="text-[10px] text-accent-cyan/70">Blue/Green Handoff</span>
                </div>
                <div className="h-[2px] w-12 bg-white/20 relative"><div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 border-l-4 border-t-4 border-b-4 border-l-white/50 border-t-transparent border-b-transparent"></div></div>
                <div className="flex flex-col items-center gap-2 p-3 bg-white/5 rounded border border-white/10">
                  <Activity size={24} className="text-accent-amber" />
                  <span>3-Probe Health Gate</span>
                  <span className="text-[10px] text-white/40">Port &amp; Endpoint</span>
                </div>
                <div className="h-[2px] w-12 bg-white/20 relative"><div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 border-l-4 border-t-4 border-b-4 border-l-white/50 border-t-transparent border-b-transparent"></div></div>
                <div className="flex flex-col items-center gap-2 text-glow-cyan text-white">
                  <ShieldCheck size={28} className="text-accent-cyan" />
                  <span className="font-bold">Auto-Rollback &lt;4s</span>
                  <span className="text-[10px] text-accent-cyan/70">Zero Downtime</span>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </section>

      {/* Public Proof Repositories & Systems */}
      <section className="container mx-auto px-6 py-12 relative z-10">
        <div className="mb-8">
          <span className="font-mono text-accent-cyan text-xs tracking-wider uppercase block mb-2">Open Proof &amp; Engineering Systems</span>
          <h2 className="text-3xl font-bold text-white">Public Proof Repositories &amp; AI / Reliability Systems</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <GlassCard className="p-6 border-accent-cyan/20" hoverEffect glowColor="cyan">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2 text-accent-cyan font-mono text-sm font-bold">
                <Github size={18} />
                <span>Nephis MCP Server</span>
              </div>
              <a
                href="https://github.com/nephis-runtime/nephis-mcp-server"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-accent-cyan hover:underline inline-flex items-center gap-1"
              >
                GitHub <ExternalLink size={12} />
              </a>
            </div>
            <p className="text-sm text-white/70 leading-relaxed mb-4">
              95-tool Model Context Protocol server (<code className="text-accent-cyan">npx -y nephis-mcp-server</code>) enabling AI agents to spawn isolated microVMs, branch PostgreSQL databases, and run verified execution loops.
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-mono text-white/60">
              <span className="px-2 py-1 bg-white/5 rounded border border-white/10">MCP</span>
              <span className="px-2 py-1 bg-white/5 rounded border border-white/10">TypeScript / Python</span>
              <span className="px-2 py-1 bg-white/5 rounded border border-white/10">95 Tools</span>
            </div>
          </GlassCard>

          <GlassCard className="p-6 border-accent-violet/20" hoverEffect glowColor="violet">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2 text-accent-violet font-mono text-sm font-bold">
                <Activity size={18} />
                <span>Nephis Benchmark Harness</span>
              </div>
              <a
                href="https://github.com/nephis-runtime/nephis-benchmark-harness"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-accent-violet hover:underline inline-flex items-center gap-1"
              >
                GitHub <ExternalLink size={12} />
              </a>
            </div>
            <p className="text-sm text-white/70 leading-relaxed mb-4">
              Reproducible N=1..30 kernel-probed benchmark harnesses measuring OverlayFS/cgroup v2 sandbox wake, <code className="text-accent-violet">/proc/smaps_rollup</code> PSS memory, and Mnemon Postgres branch wake under controlled concurrency.
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-mono text-white/60">
              <span className="px-2 py-1 bg-white/5 rounded border border-white/10">cgroups v2</span>
              <span className="px-2 py-1 bg-white/5 rounded border border-white/10">JSONL Telemetry</span>
              <span className="px-2 py-1 bg-white/5 rounded border border-white/10">N=1..30</span>
            </div>
          </GlassCard>

          <GlassCard className="p-6 border-accent-amber/20" hoverEffect glowColor="amber">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2 text-accent-amber font-mono text-sm font-bold">
                <BrainCircuit size={18} />
                <span>COURSE &amp; AI Pipelines</span>
              </div>
              <span className="text-xs font-mono text-white/50">442 Tests</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed mb-4">
              Multi-provider LLM orchestration factory (4 providers) with a deterministic AST syntax gate, JSON schema repair, and GraphRAG / Unsloth QLoRA fine-tuning workflows (Qwen3.5-4B, Q4_K_M GGUF export).
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-mono text-white/60">
              <span className="px-2 py-1 bg-white/5 rounded border border-white/10">Python AST</span>
              <span className="px-2 py-1 bg-white/5 rounded border border-white/10">GraphRAG</span>
              <span className="px-2 py-1 bg-white/5 rounded border border-white/10">QLoRA / GGUF</span>
            </div>
          </GlassCard>

          <GlassCard className="p-6 border-accent-cyan/20" hoverEffect glowColor="cyan">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2 text-accent-cyan font-mono text-sm font-bold">
                <Cpu size={18} />
                <span>Sentinel (Brain20)</span>
              </div>
              <span className="text-xs font-mono text-white/50">10/10 Fault Harness</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed mb-4">
              Closed-loop self-healing reliability engine (River streaming + conformal detection, Bayesian causal-DAG attribution, UCB1 bandit, 30s verify/rollback) verified on a 10/10 fault-injection harness and 36 tests (project-level scope).
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-mono text-white/60">
              <span className="px-2 py-1 bg-white/5 rounded border border-white/10">Python / River</span>
              <span className="px-2 py-1 bg-white/5 rounded border border-white/10">Prometheus / OTel</span>
              <span className="px-2 py-1 bg-white/5 rounded border border-white/10">36 Tests</span>
            </div>
          </GlassCard>
        </div>
      </section>
      {/* Open Source Contributions Section */}
      <section className="container mx-auto px-6 py-12 relative z-10">
        <div className="mb-8">
          <span className="font-mono text-accent-cyan text-xs tracking-wider uppercase block mb-2">Verified Open Source</span>
          <h2 className="text-3xl font-bold text-white">Open Source Contributions</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <GlassCard className="p-6 border-emerald-400/30" hoverEffect glowColor="cyan">
            <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-3">Merged Pull Requests</div>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <a href="https://github.com/pgvector/pgvector/pull/1108" target="_blank" rel="noopener noreferrer" className="text-accent-cyan hover:underline font-mono font-bold">
                  pgvector/pgvector#1108
                </a>{" "}
                — Guard <code className="text-white/90">target_clones</code> with <code className="text-white/90">__GLIBC__</code> instead of <code className="text-white/90">__gnu_linux__</code> (Alpine/musl JIT portability fix, merged Dec 2026).
              </li>
              <li>
                <a href="https://github.com/argoproj/argo-cd/pull/31981" target="_blank" rel="noopener noreferrer" className="text-accent-cyan hover:underline font-mono font-bold">
                  argoproj/argo-cd#31981
                </a>{" "}
                — Add accessible names to notification subscription buttons in Argo CD UI (merged Dec 2026).
              </li>
            </ul>
          </GlassCard>

          <GlassCard className="p-6 border-white/15" hoverEffect glowColor="violet">
            <div className="text-xs font-mono text-accent-violet uppercase tracking-wider mb-3">Open (Under Review)</div>
            <div className="flex flex-wrap gap-2 text-xs font-mono mb-4">
              <a href="https://github.com/grafana/tempo/pull/8715" target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-white/80">grafana/tempo#8715</a>
              <a href="https://github.com/grafana/alloy/pull/8090" target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-white/80">grafana/alloy#8090</a>
              <a href="https://github.com/lxml/lxml/pull/688" target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-white/80">lxml/lxml#688</a>
              <a href="https://github.com/lxml/lxml/pull/689" target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-white/80">lxml/lxml#689</a>
            </div>
            <p className="text-xs text-white/55 leading-relaxed">
              Reproducible bug reports filed across <code>curl/curl</code>, <code>haproxy/haproxy</code>, <code>earthly/earthly</code>, <code>jmoiron/sqlx</code>, <code>dtolnay/thiserror</code>, <code>biomejs/biome</code>, <code>sxyazi/yazi</code>, and <code>vitest-dev/vitest</code>.
            </p>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
