import React, { useState } from "react";
import { Link } from "react-router";
import { useCloud } from "../context/CloudContext.jsx";

export default function HomePage() {
  const {
    user,
    health,
    stats,
    projects,
    selectedProjectId,
    setSelectedProjectId,
    createProject,
    apiKeys,
    files,
    isUploading,
    uploadMessage,
    uploadFile,
    setAuthModal,
  } = useCloud();

  const [newProjectName, setNewProjectName] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  const storageProvider = health?.storageProvider || "Cloudflare R2";

  const handleCreateProject = (event) => {
    event.preventDefault();

    if (!newProjectName.trim()) return;

    createProject(newProjectName.trim());
    setNewProjectName("");
  };

  return (
    <div className="flex-1 bg-white text-zinc-950">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-48 -z-10 h-[620px] opacity-80"
        >
          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[820px] h-[480px] rounded-full bg-gradient-to-r from-indigo-200/45 via-violet-200/30 to-emerald-200/40 blur-3xl" />
          <div className="absolute right-10 top-32 w-72 h-72 rounded-full bg-indigo-100/50 blur-3xl" />
        </div>

        <div className="max-w-[1160px] mx-auto px-5 sm:px-6 pt-16 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/70 backdrop-blur px-3 py-1.5 mb-7 shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00df89] animate-pulse" />
                <span className="text-[11px] font-medium text-zinc-700">
                  {storageProvider} gateway is operational
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-bold tracking-[-0.035em] leading-[1.04] mb-6">
                Cloud storage for developers,
                <span className="block mt-2 bg-gradient-to-r from-indigo-700 via-violet-700 to-indigo-500 bg-clip-text text-transparent">
                  without the infrastructure headache.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl mb-9">
                Cloudoo removes the setup work behind modern file storage.
                Create a workspace, generate a public key, upload through one
                REST endpoint, and serve files globally through permanent CDN
                URLs—without managing buckets, IAM policies, or CORS rules.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-10">
                {user ? (
                  <>
                    <Link
                      to="/keys"
                      className="group bg-zinc-950 hover:bg-zinc-800 text-white rounded-full pl-5 pr-4 py-3 text-sm font-medium transition-all shadow-lg shadow-zinc-950/10 inline-flex items-center gap-2"
                    >
                      Manage API keys
                      <span className="transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </Link>

                    <Link
                      to="/files"
                      className="rounded-full border border-zinc-300 bg-white/80 backdrop-blur px-5 py-3 text-sm font-medium text-zinc-800 hover:bg-white hover:border-zinc-400 transition-colors"
                    >
                      Browse files
                    </Link>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setAuthModal("register")}
                      className="group bg-zinc-950 hover:bg-zinc-800 text-white rounded-full pl-5 pr-4 py-3 text-sm font-medium transition-all shadow-lg shadow-zinc-950/10 cursor-pointer inline-flex items-center gap-2"
                    >
                      Create developer account
                      <span className="transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </button>

                    <button
                      onClick={() => setAuthModal("login")}
                      className="rounded-full border border-zinc-300 bg-white/80 backdrop-blur px-5 py-3 text-sm font-medium text-zinc-800 hover:bg-white hover:border-zinc-400 transition-colors cursor-pointer"
                    >
                      Sign in
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-xs text-zinc-500">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#00df89]" />
                  Zero-egress Cloudflare R2 storage
                </span>

                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#4338ca]" />
                  One API key per application
                </span>

                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  Permanent public CDN URLs
                </span>
              </div>
            </div>

            {/* Right */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -inset-3 rounded-[30px] bg-gradient-to-br from-indigo-200/50 via-white/0 to-emerald-200/40 blur-xl opacity-70" />

                <div className="relative bg-white/85 backdrop-blur border border-indigo-100 rounded-[26px] p-6 sm:p-7 shadow-xl shadow-indigo-950/5">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] font-bold tracking-[0.16em] text-[#4338ca] uppercase">
                      Storage gateway engine
                    </span>

                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00df89] animate-pulse" />
                      Operational
                    </span>
                  </div>

                  <div className="rounded-2xl bg-gradient-to-br from-zinc-950 to-zinc-800 p-5 text-white mb-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[11px] uppercase tracking-widest text-white/50 mb-1">
                          Active provider
                        </div>
                        <div className="text-lg font-semibold">
                          {storageProvider}
                        </div>
                      </div>

                      <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center">
                        <span className="text-lg">☁️</span>
                      </div>
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-white/60">
                      Your uploads are stored across Cloudflare’s global edge
                      network and delivered through fast, permanent public
                      URLs.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-zinc-50/80 p-4 rounded-2xl border border-zinc-100">
                      <div className="text-[11px] font-medium text-zinc-500 mb-1">
                        Storage used
                      </div>
                      <div className="text-2xl font-bold tracking-tight">
                        {user ? `${stats?.totalMB ?? 0} MB` : "0 MB"}
                      </div>
                    </div>

                    <div className="bg-zinc-50/80 p-4 rounded-2xl border border-zinc-100">
                      <div className="text-[11px] font-medium text-zinc-500 mb-1">
                        Total assets
                      </div>
                      <div className="text-2xl font-bold tracking-tight">
                        {user ? stats?.totalFiles ?? 0 : 0}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-zinc-100 bg-zinc-50/70 p-4">
                    <div className="text-[11px] font-medium text-zinc-500 mb-2">
                      Upload endpoint
                    </div>

                    <code className="block text-[11px] font-mono text-zinc-700 break-all">
                      POST /v1/files/upload
                    </code>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-6 pb-16">
        <div className="border-y border-zinc-100 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
            <TrustItem
              title="Zero egress"
              description="No bandwidth download charges for served files."
            />

            <TrustItem
              title="Multi-app ready"
              description="Separate workspaces and API keys per project."
            />

            <TrustItem
              title="Global delivery"
              description="Files are served through Cloudflare’s edge network."
            />

            <TrustItem
              title="Developer-first"
              description="A simple REST API designed for rapid integration."
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="max-w-[1160px] mx-auto px-5 sm:px-6 pb-20"
      >
        <SectionHeading
          eyebrow="Built for developers"
          title="Everything you need to ship file storage"
          description="Cloudoo handles the storage layer so you can focus on building your product—not configuring cloud infrastructure."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <FeatureCard
            index="01"
            title="No cloud setup"
            description="Skip AWS and Cloudflare IAM consoles entirely. Create an application workspace and receive an upload key in seconds."
            cta="Zero IAM or CORS overhead"
            accent="indigo"
          />

          <FeatureCard
            index="02"
            title="Cloudflare R2 powered"
            description="Global edge storage with zero egress bandwidth charges. Your files stream quickly without surprise download bills."
            cta="$0 egress fees forever"
            accent="amber"
          />

          <FeatureCard
            index="03"
            title="Plug & play anywhere"
            description="Works with simple requests from React, Node.js, Python, iOS, Android, or terminal scripts."
            cta="Standard REST API"
            accent="emerald"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
          <SmallFeature
            icon="🔐"
            title="Scoped public keys"
            description="Issue an isolated public key for every app, client, or environment."
          />

          <SmallFeature
            icon="⚡"
            title="Instant CDN URLs"
            description="Receive a permanent public file URL immediately after upload."
          />

          <SmallFeature
            icon="📊"
            title="Usage visibility"
            description="Monitor assets and storage consumption from your dashboard."
          />
        </div>
      </section>

      {/* CODE SECTION */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <SectionHeading
              eyebrow="Developer experience"
              title="Integrate in one request"
              description="No SDK installation is required. Send a multipart upload request with your public key and receive a permanent CDN URL in the response."
              align="left"
            />

            <ul className="space-y-3 text-sm text-zinc-600 mb-8">
              <li className="flex gap-3">
                <span className="text-emerald-600">✓</span>
                Upload images, documents, audio, and other supported assets
              </li>

              <li className="flex gap-3">
                <span className="text-emerald-600">✓</span>
                Use the same endpoint from frontend, backend, mobile, or scripts
              </li>

              <li className="flex gap-3">
                <span className="text-emerald-600">✓</span>
                Store the returned CDN URL directly in your database
              </li>

              <li className="flex gap-3">
                <span className="text-emerald-600">✓</span>
                Keep separate workspaces for development, staging, and production
              </li>
            </ul>

            <button
              onClick={() => setAuthModal("register")}
              className="group bg-zinc-950 hover:bg-zinc-800 text-white rounded-full pl-5 pr-4 py-3 text-sm font-medium transition-all shadow-lg shadow-zinc-950/10 cursor-pointer inline-flex items-center gap-2"
            >
              Get your API key
              <span className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </button>
          </div>

          <div className="bg-zinc-950 rounded-3xl p-6 sm:p-7 text-zinc-100 shadow-xl shadow-zinc-950/10 overflow-hidden">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>

              <span className="text-[11px] font-medium text-zinc-500">
                cURL example
              </span>
            </div>

            <pre className="text-[12px] leading-relaxed font-mono overflow-x-auto text-zinc-300">
              {`curl -X POST https://api.cloudoo.dev/v1/files/upload \\
  -H "Authorization: Bearer pk_live_..." \\
  -F "file=@profile.png"`
              }
            </pre>

            <div className="mt-6 pt-5 border-t border-white/10">
              <div className="text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
                Response
              </div>

              <pre className="text-[12px] leading-relaxed font-mono overflow-x-auto text-emerald-300">
                {`{
  "success": true,
  "fileUrl": "https://cdn.cloudoo.dev/files/profile.png"
}`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* LOGGED IN CONSOLE */}
      {user ? (
        <section className="max-w-[1160px] mx-auto px-5 sm:px-6 pb-24">
          <div className="border-t border-zinc-100 pt-14 mb-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
                  Your storage console
                </h2>

                <p className="text-sm text-zinc-600 max-w-xl">
                  Manage workspaces, monitor storage consumption, and upload
                  assets directly from one place.
                </p>
              </div>

              <Link
                to="/files"
                className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50 transition-colors"
              >
                Open file manager →
              </Link>
            </div>
          </div>

          {/* Workspace bar */}
          <div className="bg-zinc-50/80 border border-zinc-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
                Active workspace
              </span>

              <select
                value={selectedProjectId}
                onChange={(event) => setSelectedProjectId(event.target.value)}
                className="bg-white border border-zinc-300 rounded-xl px-3.5 py-2 text-sm font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer shadow-xs"
              >
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>

            <form
              onSubmit={handleCreateProject}
              className="flex items-center gap-2 w-full sm:w-auto"
            >
              <input
                type="text"
                placeholder="New workspace / app..."
                value={newProjectName}
                onChange={(event) => setNewProjectName(event.target.value)}
                className="bg-white border border-zinc-300 rounded-full px-4 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-60"
              />

              <button
                type="submit"
                className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-full px-4 py-2 text-xs font-semibold shrink-0 cursor-pointer transition-all"
              >
                + Add app
              </button>
            </form>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            <ConsoleMetric
              label="Active API keys"
              value={apiKeys.length}
              description="Ready to authenticate uploads from your applications."
              linkLabel="View API keys"
              linkTo="/keys"
              icon="🔑"
            />

            <ConsoleMetric
              label="Stored assets"
              value={files.length}
              description="Files currently stored in this workspace."
              linkLabel="Open file manager"
              linkTo="/files"
              icon="📁"
            />

            <ConsoleMetric
              label="1-line integration"
              value="Ready"
              description="Works in cURL, React, Node.js, and Python."
              linkLabel="Get code snippet"
              linkTo="/integration"
              icon="⚡"
              highlight
            />
          </div>

          {/* Upload */}
          <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-indigo-50 border border-emerald-100 rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-white border border-emerald-100 px-3 py-1 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00df89]" />
                  <span className="text-[11px] font-medium text-emerald-700">
                    Live upload test
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2">
                  Upload a file and get its CDN link
                </h3>

                <p className="text-sm text-zinc-600 leading-relaxed">
                  Upload an image, audio file, or document to verify Cloudflare
                  R2 persistence and receive an instantly accessible public URL.
                </p>
              </div>

              <label className="group bg-zinc-950 hover:bg-zinc-800 text-white rounded-full px-5 py-3 text-sm font-semibold cursor-pointer transition-all inline-flex items-center gap-2 shrink-0 shadow-lg shadow-zinc-950/10">
                {isUploading ? "Uploading..." : "Select file to upload"}
                <span className="transition-transform group-hover:-translate-y-0.5">
                  ↑
                </span>

                <input
                  type="file"
                  onChange={(event) => uploadFile(event.target.files?.[0])}
                  disabled={isUploading}
                  className="hidden"
                />
              </label>
            </div>

            {uploadMessage && (
              <div className="mt-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-medium flex items-start gap-2">
                <span>✓</span>
                <span>{uploadMessage}</span>
              </div>
            )}
          </div>
        </section>
      ) : (
        <>
          {/* HOW IT WORKS */}
          <section
            id="how-it-works"
            className="max-w-[1160px] mx-auto px-5 sm:px-6 pb-20"
          >
            <SectionHeading
              eyebrow="Simple by design"
              title="How Cloudoo works"
              description="Three steps to stop thinking about cloud-storage infrastructure and start shipping your application."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <StepCard
                step="Step 01"
                title="Create a workspace"
                description="Sign in and create dedicated storage workspaces for each application you build."
                icon="🧩"
              />

              <StepCard
                step="Step 02"
                title="Copy public key"
                description={
                  <>
                    Generate a unique{" "}
                    <code className="bg-zinc-100 px-1.5 py-0.5 rounded font-mono text-[11px]">
                      pk_live_...
                    </code>{" "}
                    key with one click. No secrets to rotate or expose.
                  </>
                }
                icon="🔑"
              />

              <StepCard
                step="Step 03"
                title="Stream & deploy"
                description={
                  <>
                    Call{" "}
                    <code className="bg-zinc-100 px-1.5 py-0.5 rounded font-mono text-[11px]">
                      POST /v1/files/upload
                    </code>{" "}
                    from any project. Cloudflare R2 serves your files worldwide.
                  </>
                }
                icon="🚀"
              />
            </div>
          </section>

          {/* USE CASES */}
          <section className="max-w-[1160px] mx-auto px-5 sm:px-6 pb-20">
            <SectionHeading
              eyebrow="Use cases"
              title="Built for modern products"
              description="Cloudoo is useful wherever your application needs to store, serve, or share digital files."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <UseCase
                icon="🖼️"
                title="Profile images"
                description="Let users upload avatars and receive instantly usable image URLs."
              />

              <UseCase
                icon="📄"
                title="Documents"
                description="Store invoices, PDFs, resumes, and application attachments."
              />

              <UseCase
                icon="🎥"
                title="Media libraries"
                description="Serve images, audio, and video assets through global CDN URLs."
              />

              <UseCase
                icon="🧠"
                title="AI applications"
                description="Persist generated files, exports, and user-uploaded inputs."
              />
            </div>
          </section>

          {/* FAQ */}
          <section className="max-w-[860px] mx-auto px-5 sm:px-6 pb-24">
            <SectionHeading
              eyebrow="FAQ"
              title="Questions developers ask"
              description="Everything you need to know before integrating Cloudoo into your product."
            />

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <button
                  key={faq.question}
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  className="w-full text-left bg-zinc-50/70 border border-zinc-200 hover:border-zinc-300 rounded-2xl p-5 transition-all"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-zinc-950">
                      {faq.question}
                    </span>

                    <span className="text-zinc-400 text-lg leading-none">
                      {openFaq === index ? "−" : "+"}
                    </span>
                  </div>

                  {openFaq === index && (
                    <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </button>
              ))}
            </div>
          </section>
        </>
      )}

      {/* FINAL CTA */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-6 pb-24">
        <div className="relative overflow-hidden rounded-[32px] bg-zinc-950 text-white px-6 sm:px-12 py-14 sm:py-20 text-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.45),transparent_55%),radial-gradient(circle_at_75%_75%,rgba(16,185,129,0.35),transparent_55%)]"
          />

          <div className="relative max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00df89] animate-pulse" />
              <span className="text-[11px] font-medium text-white/80">
                Ready for your next project
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] mb-5">
              Start storing files
              <span className="block text-white/60">in minutes.</span>
            </h2>

            <p className="text-base text-white/60 leading-relaxed mb-9">
              Create your developer account, generate a public key, and upload
              your first file through Cloudoo’s simple storage gateway.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {user ? (
                <Link
                  to="/keys"
                  className="group bg-white text-zinc-950 rounded-full pl-5 pr-4 py-3 text-sm font-semibold transition-all hover:bg-zinc-100 inline-flex items-center gap-2"
                >
                  Manage API keys
                  <span className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              ) : (
                <button
                  onClick={() => setAuthModal("register")}
                  className="group bg-white text-zinc-950 rounded-full pl-5 pr-4 py-3 text-sm font-semibold transition-all hover:bg-zinc-100 cursor-pointer inline-flex items-center gap-2"
                >
                  Create free account
                  <span className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </button>
              )}

              <Link
                to="/integration"
                className="rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                View integration guide
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const faqs = [
  {
    question: "Do I need to configure an S3 bucket or CORS policy?",
    answer:
      "No. Cloudoo provides a managed storage gateway, so you can create a workspace and upload files without manually configuring buckets, IAM roles, or CORS headers.",
  },
  {
    question: "What is a public key used for?",
    answer:
      "A public key identifies the application workspace making an upload request. You can create separate keys for different apps or environments.",
  },
  {
    question: "Are the returned file URLs permanent?",
    answer:
      "Yes. Uploaded assets receive permanent public CDN URLs that can be stored in your application database and used directly in your product.",
  },
  {
    question: "Does Cloudoo charge for bandwidth?",
    answer:
      "Cloudoo is powered by Cloudflare R2, which is designed around zero egress bandwidth charges for served files.",
  },
  {
    question: "Can I use Cloudoo with React, Node.js, or Python?",
    answer:
      "Yes. Cloudoo uses a standard REST API, so it works with any language or framework capable of making HTTP requests.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}) {
  return (
    <div
      className={`mb-10 ${align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-xl"
        }`}
    >
      <div className="text-[11px] font-bold tracking-[0.18em] uppercase text-indigo-600 mb-3">
        {eyebrow}
      </div>

      <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] mb-4">
        {title}
      </h2>

      <p className="text-base text-zinc-600 leading-relaxed">{description}</p>
    </div>
  );
}

function TrustItem({ title, description }) {
  return (
    <div>
      <div className="text-sm font-semibold text-zinc-950 mb-1">{title}</div>
      <p className="text-xs text-zinc-500 leading-relaxed">{description}</p>
    </div>
  );
}

function FeatureCard({ index, title, description, cta, accent }) {
  const styles = {
    indigo: {
      wrapper: "bg-[#f6f5ff] border-indigo-100 hover:border-indigo-200",
      badge: "bg-indigo-900 text-white",
      cta: "text-indigo-700",
    },
    amber: {
      wrapper: "bg-[#fffbeb] border-amber-200/70 hover:border-amber-300",
      badge: "bg-amber-600 text-white",
      cta: "text-amber-800",
    },
    emerald: {
      wrapper: "bg-[#f2fdf6] border-emerald-200/70 hover:border-emerald-300",
      badge: "bg-emerald-800 text-white",
      cta: "text-emerald-800",
    },
  }[accent];

  return (
    <div
      className={`group ${styles.wrapper} border rounded-2xl p-6 flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-zinc-950/5`}
    >
      <div>
        <div
          className={`w-10 h-10 rounded-xl ${styles.badge} flex items-center justify-center mb-5 text-sm font-semibold`}
        >
          {index}
        </div>

        <h3 className="text-base font-semibold mb-2">{title}</h3>

        <p className="text-sm text-zinc-600 leading-relaxed">{description}</p>
      </div>

      <div
        className={`pt-7 text-xs font-medium ${styles.cta} flex items-center gap-1.5 transition-transform group-hover:translate-x-0.5`}
      >
        {cta}
        <span>→</span>
      </div>
    </div>
  );
}

function SmallFeature({ icon, title, description }) {
  return (
    <div className="bg-white border border-zinc-200 rounded-2xl p-5 transition-all hover:border-zinc-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-zinc-950/5">
      <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center mb-4">
        <span>{icon}</span>
      </div>

      <h3 className="text-sm font-semibold mb-1.5">{title}</h3>
      <p className="text-xs text-zinc-600 leading-relaxed">{description}</p>
    </div>
  );
}

function ConsoleMetric({
  label,
  value,
  description,
  linkLabel,
  linkTo,
  icon,
  highlight = false,
}) {
  return (
    <div className="group bg-white border border-zinc-200 rounded-3xl p-6 transition-all hover:border-zinc-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-zinc-950/5">
      <div className="flex items-start justify-between mb-5">
        <div className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
          {label}
        </div>

        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm ${highlight
              ? "bg-indigo-50 border border-indigo-100"
              : "bg-zinc-50 border border-zinc-100"
            }`}
        >
          {icon}
        </div>
      </div>

      <div
        className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 ${highlight ? "text-[#4f46e5]" : "text-zinc-950"
          }`}
      >
        {value}
      </div>

      <p className="text-sm text-zinc-600 leading-relaxed mb-6">
        {description}
      </p>

      <Link
        to={linkTo}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 border border-zinc-200 hover:bg-zinc-50 rounded-full px-4 py-2 transition-all"
      >
        {linkLabel}
        <span className="transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </Link>
    </div>
  );
}

function StepCard({ step, title, description, icon }) {
  return (
    <div className="p-6 rounded-2xl border border-zinc-200/80 bg-zinc-50/60 transition-all hover:bg-white hover:border-zinc-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-zinc-950/5">
      <div className="w-10 h-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center mb-5">
        <span>{icon}</span>
      </div>

      <div className="text-[11px] font-bold text-indigo-600 uppercase tracking-widest mb-2">
        {step}
      </div>

      <h3 className="text-base font-semibold mb-2">{title}</h3>

      <p className="text-sm text-zinc-600 leading-relaxed">{description}</p>
    </div>
  );
}

function UseCase({ icon, title, description }) {
  return (
    <div className="bg-white border border-zinc-200 rounded-2xl p-6 transition-all hover:border-zinc-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-zinc-950/5">
      <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center mb-4">
        <span>{icon}</span>
      </div>

      <h3 className="text-sm font-semibold mb-1.5">{title}</h3>
      <p className="text-xs text-zinc-600 leading-relaxed">{description}</p>
    </div>
  );
}