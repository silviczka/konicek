import { useEffect, useId, useRef, useState, type ChangeEvent } from "react";
import type { Language } from "../lib/i18n.ts";
import type { Messages } from "../lib/messages.ts";
import {
  MAX_LENGTH,
  PHOTO_MAX_SIZE,
  fitWithin,
  type Profile,
  type ProfileTextField,
} from "../lib/profile.ts";
import { SCREEN_HASH } from "../lib/screen.ts";
import { LanguageSwitch } from "./LanguageSwitch.tsx";
import { ProfileCard } from "./ProfileCard.tsx";

type ProfileScreenProps = {
  profile: Profile;
  /** Saves the profile; returns false when the browser refused to store it. */
  onChange: (profile: Profile) => boolean;
  /** Texts are edited per language: this is the version being edited. */
  language: Language;
  onSwitchLanguage: () => void;
  t: Messages;
};

/** Shrinks a picture to a small JPEG data URL that fits in localStorage. */
async function toPhotoDataUrl(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const { width, height } = fitWithin(
    bitmap.width,
    bitmap.height,
    PHOTO_MAX_SIZE,
  );
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is not available");
  // JPEG has no transparency: paint the card color behind transparent pictures.
  const background = getComputedStyle(document.documentElement)
    .getPropertyValue("--color-card")
    .trim();
  if (background) {
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);
  }
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  return background
    ? canvas.toDataURL("image/jpeg", 0.85)
    : canvas.toDataURL("image/png");
}

const fieldClass =
  "w-full rounded-tag border-2 border-ink bg-card px-3 py-2 font-normal placeholder:text-ink-soft focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-carrot";
const buttonClass =
  "cursor-pointer rounded-full border-2 border-ink px-4 py-1.5 font-semibold transition-transform hover:scale-105 active:scale-95 motion-reduce:transition-none";
const focusRing =
  "focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-carrot";

export function ProfileScreen({
  profile,
  onChange,
  language,
  onSwitchLanguage,
  t,
}: ProfileScreenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [error, setError] = useState("");
  const id = useId();

  // Moving focus to the heading tells keyboard and screen reader users the screen changed.
  useEffect(() => headingRef.current?.focus(), []);

  function setText(field: ProfileTextField, value: string) {
    onChange({ ...profile, [field]: { ...profile[field], [language]: value } });
  }

  function textProps(field: ProfileTextField) {
    return {
      value: profile[field][language],
      maxLength: MAX_LENGTH[field],
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setText(field, event.currentTarget.value),
      className: fieldClass,
    };
  }

  async function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    input.value = ""; // lets you pick the same file again
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError(t.profile.notImage);
      return;
    }
    try {
      const photo = await toPhotoDataUrl(file);
      setError(onChange({ ...profile, photo }) ? "" : t.profile.saveFailed);
    } catch {
      setError(t.profile.notImage);
    }
  }

  return (
    <section
      aria-labelledby="profile-title"
      className="-mx-4 flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-4 pb-4"
    >
      <div className="flex items-center justify-between gap-2 pt-1">
        <a
          href={SCREEN_HASH.deck}
          className={`text-ink-soft hover:text-ink rounded-full px-1 font-semibold ${focusRing}`}
        >
          <span aria-hidden="true">← </span>
          {t.profile.back}
        </a>
        <LanguageSwitch onSwitch={onSwitchLanguage} t={t} />
      </div>
      <h2
        id="profile-title"
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-4xl font-semibold outline-none"
      >
        {t.profile.title}
      </h2>

      <div className="flex flex-col gap-2">
        <p className="text-ink-soft text-sm font-semibold">
          {t.profile.preview}
        </p>
        <ProfileCard profile={profile} language={language} t={t} />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          id={`${id}-photo`}
          type="file"
          accept="image/*"
          onChange={handlePhoto}
          className="peer sr-only"
        />
        <label
          htmlFor={`${id}-photo`}
          className={`${buttonClass} bg-hay peer-focus-visible:outline-carrot peer-focus-visible:outline-4 peer-focus-visible:outline-offset-4`}
        >
          {profile.photo ? t.profile.change : t.profile.upload}
        </label>
        {profile.photo && (
          <button
            type="button"
            onClick={() => {
              onChange({ ...profile, photo: null });
              setError("");
            }}
            className={`${buttonClass} bg-card ${focusRing}`}
          >
            {t.profile.remove}
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="text-nope font-semibold">
          {error}
        </p>
      )}

      <div className="rounded-tag bg-blush flex flex-col items-start gap-2 p-3 text-sm">
        <p>{t.profile.editingIn}</p>
        <button
          type="button"
          onClick={onSwitchLanguage}
          lang={t.switchLanguage.to}
          className={`${buttonClass} bg-card text-sm ${focusRing}`}
        >
          {t.profile.editOther}
        </button>
      </div>

      <label className="flex flex-col gap-1 font-semibold">
        {t.profile.name}
        <input
          type="text"
          placeholder={t.profile.namePlaceholder}
          autoComplete="nickname"
          {...textProps("name")}
        />
      </label>

      <label className="flex flex-col gap-1 font-semibold">
        {t.profile.age}
        <input
          type="text"
          placeholder={t.profile.agePlaceholder}
          {...textProps("age")}
        />
      </label>

      <label className="flex flex-col gap-1 font-semibold">
        {t.profile.bio}
        <textarea
          rows={3}
          placeholder={t.profile.bioPlaceholder}
          {...textProps("bio")}
          className={`${fieldClass} resize-none`}
        />
      </label>

      <label className="flex flex-col gap-1 font-semibold">
        {t.profile.interests}
        <input
          type="text"
          aria-describedby={`${id}-interests-hint`}
          {...textProps("interests")}
        />
        <span
          id={`${id}-interests-hint`}
          className="text-ink-soft text-sm font-normal"
        >
          {t.profile.interestsHint}
        </span>
      </label>

      <p className="text-ink-soft text-sm">
        <span aria-hidden="true">🔒 </span>
        {t.profile.privacy}
      </p>
    </section>
  );
}
