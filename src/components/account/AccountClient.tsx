"use client";

import { useCallback, useEffect, useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  Eye,
  EyeOff,
  ChevronRight,
  CreditCard,
  Download,
  FileCheck2,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  MapPin,
  Package,
  Plus,
  Trash2,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { coaRecords } from "@/data/coa-records";
import type { AccountUser } from "@/lib/local-account";
import PageHero from "../PageHero";

interface AccountOrderItem {
  slug?: string;
  productSlug?: string;
  variantId?: string;
  variant_id?: string;
  name: string;
}
interface AccountOrder {
  id: string;
  order_number: string;
  status: string;
  total: number;
  items: AccountOrderItem[];
}
interface AccountAddress {
  id: string;
  label: string;
  full_name: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  postal_code: string;
}
interface AccountData {
  user: AccountUser | null;
  orders: AccountOrder[];
  addresses: AccountAddress[];
}
type Reload = () => Promise<void>;

const nav = [
  { slug: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { slug: "orders", label: "Orders", icon: Package },
  { slug: "downloads", label: "Downloads & COAs", icon: Download },
  { slug: "addresses", label: "Addresses", icon: MapPin },
  { slug: "details", label: "Account details", icon: UserRound },
  { slug: "password", label: "Password", icon: LockKeyhole },
  { slug: "payment-methods", label: "Payment methods", icon: CreditCard },
];
const input =
  "h-12 w-full rounded-lg border border-primary/20 bg-white px-4 text-sm text-primary-dark outline-none transition-all duration-300 placeholder:text-muted focus:border-secondary focus:ring-2 focus:ring-secondary/20";
const money = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    Number(n) || 0
  );
const emptyAddress = {
  label: "Shipping",
  full_name: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  postal_code: "",
};
async function api(
  action: string,
  data: object
): Promise<Record<string, unknown>> {
  const res = await fetch(`/api/account/${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = (await res.json()) as Record<string, unknown>;
  if (!res.ok) throw new Error(String(json.error || "Request failed."));
  return json;
}
function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = true,
  minLength,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  minLength?: number;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm font-semibold text-primary">
      {label}
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        minLength={minLength}
        autoComplete={autoComplete}
        className={`${input} mt-2`}
      />
    </label>
  );
}

function Button({
  children,
  busy = false,
}: {
  children: ReactNode;
  busy?: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="btn-primary h-12 gap-2 px-6 sm:h-12 sm:px-7"
    >
      {busy && (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none"
        />
      )}

      {busy ? "Please wait..." : children}
    </button>
  );
}
function Panel({
  title,
  subtitle,
  children,
  action,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="relative min-w-0 rounded-2xl border border-primary/15 bg-white p-4 shadow-sm sm:p-7">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-secondary/30 pb-5">
        <div>
          <h2 className="font-heading text-xl font-bold tracking-tight text-primary sm:text-2xl">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
              {subtitle}
            </p>
          )}
        </div>

        {action}
      </header>

      {children}
    </section>
  );
}
function Empty({
  icon: Icon,
  title,
  description,
  href,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="relative isolate flex flex-col items-center overflow-hidden rounded-xl border border-dashed border-primary/20 bg-linear-to-br from-white to-surface px-5 py-10 text-center sm:py-12">
      <div className="relative flex size-16 items-center justify-center rounded-2xl border border-secondary/25 bg-linear-to-br from-primary-dark via-primary to-primary-light text-secondary-light shadow-sm">
        <Icon size={32} strokeWidth={1.4} aria-hidden="true" />
      </div>

      <h3 className="font-heading mt-5 text-xl font-bold tracking-tight text-primary">
        {title}
      </h3>

      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
        {description}
      </p>

      {href && (
        <Link href={href} className="btn-primary mt-5">
          {action}
        </Link>
      )}
    </div>
  );
}
function AuthForms({
  section,
  onSuccess,
}: {
  section: string;
  onSuccess: () => void;
}) {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
  });

  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const change = (e: ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({
      ...p,
      [e.target.name]: e.target.value,
    }));

  async function submit(e: FormEvent<HTMLFormElement>, action: string) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");

    try {
      const result = await api(action, form);

      if (action === "forgot") {
        setMessage(String(result.message));
      } else {
        onSuccess();
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  const [register, setRegister] = useState(section === "register");
  const [visible, setVisible] = useState(false);
  const forgot = section === "lost-password";
  const action = forgot ? "forgot" : register ? "register" : "login";
  const buttonText = forgot
    ? "Send Reset Link"
    : register
      ? "Create Account"
      : "Sign In";

  const switchMode = (next: boolean) => {
    if (next === register || busy) return;
    setRegister(next);
    setVisible(false);
    setMessage("");
    setError("");
    setForm((previous) => ({ ...previous, password: "" }));
  };

  const fieldClass =
    "mt-2 h-12 w-full min-w-0 rounded-[14px] border border-black/10 bg-[#f7f7f7] px-4 font-sans text-base font-normal text-primary outline-none transition-colors placeholder:text-[#777] hover:border-black/20 focus:border-primary/60 focus:bg-white focus:ring-4 focus:ring-black/[0.04] sm:h-[50px] sm:text-sm";
  const labelClass =
    "block min-w-0 font-heading text-[13px] font-semibold text-primary";

  return (
    <section
      aria-labelledby="auth-heading"
      className="mx-auto grid w-full max-w-[1100px] overflow-hidden rounded-[26px] border border-black/[0.08] bg-white shadow-[0_18px_65px_rgba(0,0,0,0.065)] sm:rounded-[36px] lg:grid-cols-[47%_53%]"
    >
      {/* Product photography and account benefits */}
      <div className="relative isolate flex min-h-[128px] flex-col justify-end overflow-hidden bg-[#ededed] p-5 sm:min-h-[170px] sm:p-8 lg:min-h-[610px] lg:p-10 xl:p-12">
        <Image
          src="/assets-v/home-img.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1150px) 517px, (min-width: 1024px) 47vw, 100vw"
          className="pointer-events-none -z-20 object-cover object-[center_40%] lg:object-top"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-[#f3f3f3] via-[#f3f3f3]/85 to-transparent lg:bg-linear-to-t lg:from-[#f2f2f2] lg:from-25% lg:via-[#f2f2f2]/95 lg:via-40% lg:to-transparent lg:to-73%"
        />

        <h2 className="mt-3 font-heading text-[clamp(1.35rem,5.5vw,2rem)] leading-[1.08] font-medium tracking-[-0.04em] text-primary normal-case lg:text-[clamp(2rem,3vw,2.65rem)]">
          Your research.
          <span className="block text-[#606060]">All in one place.</span>
        </h2>
        <ul className="mt-6 hidden space-y-3 lg:block">
          {[
            "Track your orders",
            "Access batch reports",
            "Manage shipping addresses",
          ].map((benefit) => (
            <li
              key={benefit}
              className="flex items-center gap-3 font-sans text-sm text-primary"
            >
              <span className="grid size-5 place-items-center rounded-full border border-black/10 bg-white shadow-sm">
                <Check size={12} strokeWidth={2} aria-hidden="true" />
              </span>
              {benefit}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex min-w-0 flex-col justify-center px-5 py-7 sm:px-10 sm:py-10 lg:px-12 xl:px-16">
        <div className="mx-auto w-full max-w-[450px]">
          {!forgot && (
            <div
              role="group"
              aria-label="Account access"
              className="grid grid-cols-2 rounded-full border border-black/[0.05] bg-[#f1f1f1] p-1.5"
            >
              {["Sign In", "Create Account"].map((label, i) => {
                const active = register === (i === 1);
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={active}
                    disabled={busy}
                    onClick={() => switchMode(i === 1)}
                    className={`min-h-11 rounded-full px-1 font-heading text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-primary sm:text-[13px] ${active ? "bg-white text-primary shadow-[0_2px_8px_rgba(0,0,0,0.09)]" : "text-muted hover:text-primary"}`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}

          <h1
            id="auth-heading"
            className="mt-7 font-heading text-[clamp(1.85rem,4vw,2.75rem)] leading-[1.1] font-medium tracking-[-0.045em] text-primary normal-case sm:mt-9"
          >
            {forgot ? "Reset your " : register ? "Create your " : "Welcome "}
            <span className="text-[#666]">
              {forgot ? "password" : register ? "account" : "back"}
            </span>
          </h1>
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
            {forgot
              ? "Enter your account email to request a password reset link."
              : register
                ? "Save your addresses and keep track of your EVEXIA orders."
                : "Sign in to access your EVEXIA account."}
          </p>

          <form
            key={action}
            onSubmit={(e) => submit(e, action)}
            aria-busy={busy}
            className="mt-7 space-y-5"
          >
            {!forgot && register && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {(["first_name", "last_name"] as const).map((name) => (
                  <label key={name} className={labelClass}>
                    {name === "first_name" ? "First name" : "Last name"}
                    <input
                      name={name}
                      autoComplete={
                        name === "first_name" ? "given-name" : "family-name"
                      }
                      value={form[name]}
                      onChange={change}
                      required
                      className={fieldClass}
                    />
                  </label>
                ))}
              </div>
            )}

            <label className={labelClass}>
              Email address
              <input
                name="email"
                type="email"
                autoComplete={action === "login" ? "username" : "email"}
                required
                value={form.email}
                onChange={change}
                placeholder="you@example.com"
                className={fieldClass}
              />
            </label>

            {!forgot && (
              <div>
                <label htmlFor="account-password" className={labelClass}>
                  Password
                </label>
                <div className="relative mt-2">
                  <input
                    id="account-password"
                    name="password"
                    type={visible ? "text" : "password"}
                    required
                    minLength={register ? 8 : undefined}
                    autoComplete={
                      register ? "new-password" : "current-password"
                    }
                    value={form.password}
                    onChange={change}
                    placeholder={
                      register ? "At least 8 characters" : "Enter your password"
                    }
                    className={fieldClass + " mt-0! pr-14!"}
                  />
                  <button
                    type="button"
                    aria-label={visible ? "Hide password" : "Show password"}
                    onClick={() => setVisible((v) => !v)}
                    className="absolute top-1/2 right-1 grid size-11 -translate-y-1/2 place-items-center rounded-full text-muted hover:text-primary focus-visible:outline-2"
                  >
                    {visible ? (
                      <EyeOff size={18} aria-hidden="true" />
                    ) : (
                      <Eye size={18} aria-hidden="true" />
                    )}
                  </button>
                </div>
                {register ? (
                  <p className="mt-2 text-xs text-muted">
                    Use at least 8 characters.
                  </p>
                ) : (
                  <div className="mt-3 text-right">
                    <Link
                      href="/account/lost-password"
                      className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                )}
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}
            {message && (
              <p
                role="status"
                className="rounded-xl bg-[#f3f3f3] px-4 py-3 text-sm text-primary"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="btn-primary group h-[54px]! w-full px-12! disabled:cursor-wait disabled:opacity-60"
            >
              {busy ? "Please wait…" : buttonText}
              <span
                aria-hidden="true"
                className="absolute right-1.5 grid size-10 place-items-center rounded-full border border-white/20 bg-white/10 transition-transform group-enabled:group-hover:rotate-45 motion-reduce:transition-none"
              >
                <ArrowUpRight size={19} strokeWidth={1.65} />
              </span>
            </button>
          </form>

          <div className="mt-6 border-t border-black/[0.08] pt-5 text-center text-[13px] text-muted">
            {forgot ? (
              <Link
                href="/account"
                className="font-semibold text-primary hover:underline"
              >
                Back to sign in
              </Link>
            ) : (
              <>
                {register ? "Already have an account? " : "New to EVEXIA? "}
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => switchMode(!register)}
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {register ? "Sign In" : "Create Account"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Orders({ orders }: { orders: AccountOrder[] }) {
  return (
    <Panel
      title="Orders"
      subtitle="View your order history and current order status."
    >
      {orders.length ? (
        <div className="space-y-3">
          {orders.map((o) => (
            <div
              key={o.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-primary/10 bg-surface px-4 py-4 text-sm transition-colors hover:border-secondary/40"
            >
              <div>
                <p className="text-primary font-semibold">{o.order_number}</p>
                <p className="mt-1.5 inline-flex rounded-md border border-primary/10 bg-white px-2 py-0.5 text-xs font-medium text-primary capitalize">
                  {o.status.replaceAll("_", " ")}
                </p>
              </div>
              <strong className="font-heading text-lg font-bold tabular-nums text-primary">
                {money(o.total)}
              </strong>
            </div>
          ))}
        </div>
      ) : (
        <Empty
          icon={Package}
          title="No orders yet"
          description="No orders are recorded in your account yet."
          href="/shop"
          action="Browse compounds"
        />
      )}
    </Panel>
  );
}
function Downloads({ orders }: { orders: AccountOrder[] }) {
  const docs: { key: string; name: string; lot: string; url: string }[] = [],
    seen = new Set<string>();
  for (const order of orders)
    for (const item of order.items || []) {
      const slug = item.slug || item.productSlug,
        variantId = item.variantId || item.variant_id;
      const record =
        coaRecords[`${slug}:${variantId}`] ||
        (variantId ? coaRecords[variantId] : undefined);
      if (!record?.pdfUrl || record.demo || !slug || !variantId) continue;
      const key = `${slug}:${variantId}:${record.lot || ""}`;
      if (seen.has(key)) continue;
      seen.add(key);
      docs.push({ key, name: item.name, lot: record.lot, url: record.pdfUrl });
    }
  return (
    <Panel
      title="Downloads & COAs"
      subtitle="Certificates associated with recorded orders."
    >
      {docs.length ? (
        <div className="space-y-4">
          {docs.map((d) => (
            <a
              key={d.key}
              target="_blank"
              rel="noopener noreferrer"
              href={d.url}
              className="group flex items-center justify-between gap-3 rounded-xl border border-primary/15 bg-surface p-4 text-sm font-semibold text-primary transition-colors hover:border-secondary hover:bg-white"
            >
              <span>
                {d.name} · {d.lot}
              </span>
              <ArrowUpRight
                size={18}
                className="shrink-0 text-secondary-dark transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />
            </a>
          ))}
        </div>
      ) : (
        <Empty
          icon={FileCheck2}
          title="No documents available"
          description="Verified certificates for your orders will appear here when available."
          href="/coa"
          action="Browse CoA library"
        />
      )}
    </Panel>
  );
}
function Addresses({
  addresses,
  reload,
}: {
  addresses: AccountAddress[];
  reload: Reload;
}) {
  const [editing, setEditing] = useState(false),
    [form, setForm] = useState(emptyAddress),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const change = (e: ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  const edit = (row: AccountAddress | null) => {
    setForm(row ? { ...emptyAddress, ...row } : emptyAddress);
    setEditing(true);
    setError("");
  };
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api("address-save", form);
      setEditing(false);
      reload();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }
  async function remove(id: string) {
    if (!confirm("Remove this address?")) return;
    try {
      await api("address-delete", { id });
      reload();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }
  return (
    <Panel
      title="Addresses"
      subtitle="Manage your saved US shipping addresses."
      action={
        !editing && (
          <button
            type="button"
            onClick={() => edit(null)}
            className="btn-primary h-11! px-5!"
          >
            <Plus size={17} /> Add address
          </button>
        )
      }
    >
      {editing ? (
        <form onSubmit={save} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Label"
              name="label"
              value={form.label}
              onChange={change}
            />
            <Field
              label="Full name"
              name="full_name"
              value={form.full_name}
              onChange={change}
            />
          </div>
          <Field
            label="Address line 1"
            name="address1"
            value={form.address1}
            onChange={change}
          />
          <Field
            label="Address line 2"
            name="address2"
            required={false}
            value={form.address2}
            onChange={change}
          />
          <div className="grid gap-4 sm:grid-cols-3">
            <Field
              label="City"
              name="city"
              value={form.city}
              onChange={change}
            />
            <Field
              label="State"
              name="state"
              value={form.state}
              onChange={change}
            />
            <Field
              label="ZIP"
              name="postal_code"
              value={form.postal_code}
              onChange={change}
            />
          </div>
          <div className="flex gap-3">
            <Button busy={busy}>Save address</Button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-full border border-primary/20 px-5 text-sm font-semibold text-primary transition-colors hover:border-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : addresses.length ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {addresses.map((a) => (
            <article
              key={a.id}
              className="overflow-hidden rounded-xl border border-primary/15 bg-linear-to-br from-white to-surface p-5 transition-colors hover:border-secondary/60"
            >
              <strong className="block border-b border-secondary/25 pb-3 font-heading text-base font-bold text-primary">
                {a.label}
              </strong>
              <address className="mt-3 text-[14px] leading-7 text-muted not-italic">
                {a.full_name}
                <br />
                {a.address1} {a.address2}
                <br />
                {a.city}, {a.state} {a.postal_code}
              </address>
              <div className="mt-4 flex gap-4">
                <button
                  type="button"
                  onClick={() => edit(a)}
                  className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => remove(a.id)}
                  className="flex items-center gap-1 text-[14px] text-red-600"
                >
                  <Trash2 size={15} /> Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <Empty
          icon={MapPin}
          title="No addresses saved"
          description="Add a shipping address to your account."
        />
      )}
      {error && (
        <p role="alert" className="mt-4 text-[14px] text-red-600">
          {error}
        </p>
      )}
    </Panel>
  );
}
function Details({ user, reload }: { user: AccountUser; reload: Reload }) {
  const [form, setForm] = useState({ ...user }),
    [busy, setBusy] = useState(false),
    [notice, setNotice] = useState("");
  const change = (e: ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    try {
      await api("details", form);
      setNotice("Account details saved.");
      reload();
    } catch (e) {
      setNotice(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <Panel title="Account details" subtitle="Keep your information up to date.">
      <form onSubmit={save} className="max-w-2xl space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="First name"
            name="first_name"
            value={form.first_name}
            onChange={change}
          />
          <Field
            label="Last name"
            name="last_name"
            value={form.last_name}
            onChange={change}
          />
        </div>
        <Field
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={change}
        />
        <Field
          label="Phone"
          name="phone"
          type="tel"
          required={false}
          value={form.phone || ""}
          onChange={change}
        />
        <Button busy={busy}>Save changes</Button>
        {notice && (
          <p role="status" className="text-primary text-[14px]">
            {notice}
          </p>
        )}
      </form>
    </Panel>
  );
}
function Password({
  resetToken,
  onSuccess,
}: {
  resetToken?: string;
  onSuccess?: () => void;
}) {
  const [form, setForm] = useState({
      current_password: "",
      password: "",
      confirm: "",
    }),
    [busy, setBusy] = useState(false),
    [notice, setNotice] = useState("");
  const change = (e: ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setNotice("Passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      const res = await api(resetToken ? "reset" : "password", {
        ...form,
        token: resetToken,
      });
      setNotice(String(res.message));
      setForm({ current_password: "", password: "", confirm: "" });
      if (resetToken && onSuccess) setTimeout(onSuccess, 900);
    } catch (e) {
      setNotice(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <Panel
      title={resetToken ? "Reset password" : "Change password"}
      subtitle="Use at least eight characters."
    >
      <form onSubmit={submit} className="max-w-xl space-y-5">
        {!resetToken && (
          <Field
            label="Current password"
            name="current_password"
            type="password"
            value={form.current_password}
            onChange={change}
          />
        )}
        <Field
          label="New password"
          name="password"
          type="password"
          minLength={8}
          value={form.password}
          onChange={change}
        />
        <Field
          label="Confirm password"
          name="confirm"
          type="password"
          minLength={8}
          value={form.confirm}
          onChange={change}
        />
        <Button busy={busy}>Update password</Button>
        {notice && (
          <p role="status" className="text-primary text-[14px]">
            {notice}
          </p>
        )}
      </form>
    </Panel>
  );
}

export default function AccountClient({
  section = "dashboard",
}: {
  section?: string;
}) {
  const router = useRouter(),
    params = useSearchParams(),
    token = params.get("token");
  const [data, setData] = useState<AccountData>({
      user: null,
      orders: [],
      addresses: [],
    }),
    [ready, setReady] = useState(false);
  const reload = useCallback(async () => {
    try {
      const res = await fetch("/api/account/me", { cache: "no-store" });
      setData((await res.json()) as AccountData);
    } catch {
      setData({ user: null, orders: [], addresses: [] });
    } finally {
      setReady(true);
    }
  }, []);
  useEffect(() => {
    reload();
  }, [reload]);
  async function logout() {
    await api("logout", {});
    setData({ user: null, orders: [], addresses: [] });
    router.replace("/account");
  }
  const { user, orders, addresses } = data;
  const active = nav.find((n) => n.slug === section) || nav[0];
  return (
    <main className="min-h-screen bg-surface">
      {ready && user && section !== "reset-password" && (
        <PageHero
          breadcrumb="My Account"
          title={user && section !== "dashboard" ? active.label : "My"}
          highlight={user && section !== "dashboard" ? undefined : "Account."}
          description={
            user
              ? "Manage your account and orders."
              : "Sign in or create an account."
          }
        />
      )}
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${!ready || !user || section === "reset-password" ? "pt-28 pb-12 sm:pt-32 lg:pt-36 lg:pb-20" : ""}`}
      >
        {!ready ? (
          <p role="status" className="py-16 text-[15px] text-muted">
            Loading account...
          </p>
        ) : section === "reset-password" && token ? (
          <div className="mx-auto max-w-xl py-12">
            <Password
              resetToken={token}
              onSuccess={() => router.replace("/account")}
            />
          </div>
        ) : !user ? (
          <AuthForms
            key={section}
            section={section}
            onSuccess={() => {
              reload();
              router.replace("/account");
            }}
          />
        ) : (
          <div className="grid items-start gap-5 py-8 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-7 lg:py-10">
            <aside className="overflow-hidden rounded-2xl border border-primary/15 bg-white shadow-sm lg:sticky lg:top-[calc(var(--header-offset,96px)+16px)]">
              {/* Profile */}
              <div className="relative isolate flex items-center gap-3 overflow-hidden border-b border-secondary/40 bg-linear-to-br from-primary-dark via-primary to-primary-light p-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-secondary/40 bg-secondary/10 font-heading text-xl font-bold text-secondary-light">
                  {user.first_name?.charAt(0)?.toUpperCase() || "R"}
                </span>

                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-white">
                    {user.first_name} {user.last_name}
                  </p>

                  <p className="mt-1 truncate text-[11px] text-white/75">
                    {user.email}
                  </p>
                </div>
              </div>

              {/* Navigation */}
              <nav
                aria-label="Account sections"
                className="grid grid-cols-2 gap-1 p-3 sm:grid-cols-3 lg:grid-cols-1"
              >
                {nav.map(({ slug, label, icon: Icon }) => {
                  const selected = active.slug === slug;

                  return (
                    <Link
                      key={slug}
                      href={
                        slug === "dashboard" ? "/account" : `/account/${slug}`
                      }
                      aria-current={selected ? "page" : undefined}
                      className={`group flex min-w-0 items-center gap-2.5 rounded-lg border px-3 py-3 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                        selected
                          ? "border-secondary/40 bg-linear-to-r from-primary-dark via-primary to-primary-light text-white shadow-sm"
                          : "border-transparent text-primary/80 hover:border-secondary/20 hover:bg-secondary/10 hover:text-primary-dark"
                      }`}
                    >
                      <Icon
                        size={17}
                        strokeWidth={1.7}
                        className={`shrink-0 ${selected ? "text-secondary-light" : "text-primary/75"}`}
                      />

                      <span>{label}</span>

                      {selected && (
                        <ChevronRight
                          size={15}
                          className="ml-auto hidden text-secondary-light lg:block"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Logout */}
              <div className="border-t border-primary/10 p-3">
                <button
                  type="button"
                  onClick={logout}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-xs font-semibold text-red-600 transition-colors duration-300 hover:bg-red-100"
                >
                  <LogOut size={16} strokeWidth={1.8} />
                  Sign Out
                </button>
              </div>
            </aside>
            <div className="min-w-0 space-y-5">
              {active.slug === "dashboard" && (
                <>
                  <div className="relative isolate overflow-hidden rounded-2xl border border-secondary/30 bg-linear-to-br from-primary-dark via-primary to-primary-light p-6 sm:p-8">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_right,var(--color-secondary)_0%,transparent_65%)] opacity-20"
                    />
                    <h2 className="font-heading text-[clamp(1.8rem,3vw,2.8rem)] font-bold tracking-tight text-white">
                      Welcome,{" "}
                      <span className="text-secondary-light">
                        {user.first_name}.
                      </span>
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-white/75">
                      Manage your orders, documentation, and account in one
                      place.
                    </p>
                  </div>
                  <Orders orders={orders.slice(0, 3)} />
                  <Panel title="Quick Access">
                    <div className="grid gap-3 sm:grid-cols-2">
                      {nav.slice(1, 5).map(({ slug, label, icon: Icon }) => (
                        <Link
                          key={slug}
                          href={`/account/${slug}`}
                          className="group flex items-center gap-3 rounded-xl border border-primary/15 bg-surface p-4 text-sm font-semibold text-primary transition-all duration-300 hover:border-secondary hover:bg-white hover:shadow-sm motion-safe:hover:-translate-y-0.5"
                        >
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-primary-dark to-primary-light text-secondary-light">
                            <Icon size={19} strokeWidth={1.7} />
                          </span>
                          {label}
                          <ArrowUpRight
                            size={16}
                            className="ml-auto shrink-0 text-secondary-dark transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                          />
                        </Link>
                      ))}
                    </div>
                  </Panel>
                </>
              )}
              {active.slug === "orders" && <Orders orders={orders} />}
              {active.slug === "downloads" && <Downloads orders={orders} />}
              {active.slug === "addresses" && (
                <Addresses addresses={addresses} reload={reload} />
              )}
              {active.slug === "details" && (
                <Details key={user.id} user={user} reload={reload} />
              )}
              {active.slug === "password" && <Password />}
              {active.slug === "payment-methods" && (
                <Panel
                  title="Payment methods"
                  subtitle="Saved payment methods require an integrated payment provider."
                >
                  <Empty
                    icon={CreditCard}
                    title="No saved payment methods"
                    description="Card data is not stored by this local account system."
                  />
                </Panel>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
