import { getProviderMeta } from "@easyclaw/core";
import type { LLMProvider } from "@easyclaw/core";
import { PricingTable } from "./PricingTable.js";
import { useProviderForm } from "./provider-setup/use-provider-form.js";
import { ApiKeyForm } from "./provider-setup/ApiKeyForm.js";


export interface ProviderSetupFormProps {
  /** Called after a provider key is successfully saved. */
  onSave: (provider: string) => void;
  /** Form card title. */
  title?: string;
  /** Description below the title. */
  description?: string;
  /** Primary save button label (defaults to t("common.save")). */
  saveButtonLabel?: string;
  /** Validating state label (defaults to t("providers.validating")). */
  validatingLabel?: string;
  /** Saving state label (defaults to "..."). */
  savingLabel?: string;
  /** "card" (default): section-card with h3. "page": no card, h1 heading for standalone pages like onboarding. */
  variant?: "card" | "page";
}

export function ProviderSetupForm({
  onSave,
  title,
  description,
  saveButtonLabel,
  validatingLabel,
  savingLabel,
  variant = "card",
}: ProviderSetupFormProps) {
  const form = useProviderForm(onSave);
  const { t, provider, error, leftCardRef, leftHeight, pricingList, pricingLoading } = form;
  const providerMeta = getProviderMeta(provider as LLMProvider);

  return (
    <div className="page-two-col">
      <div ref={leftCardRef} className={variant === "card" ? "section-card page-col-main" : "flex-1"}>
        {title && (variant === "card" ? <h3>{title}</h3> : <h1>{title}</h1>)}
        {description && <p>{description}</p>}

        {error && (
          <div className="error-alert">
            {t(error.key)}{error.detail}
            {error.hover && <details className="error-details"><summary>{t("providers.errorDetails")}</summary><code>{error.hover}</code></details>}
          </div>
        )}

        <div className="provider-lockup">
          <div className="provider-lockup-mark" aria-hidden="true">OR</div>
          <div>
            <div className="provider-lockup-title">{providerMeta?.label ?? provider}</div>
            <div className="provider-lockup-copy">
              {t("providers.openrouterOnlyBody")}
            </div>
          </div>
        </div>

        <ApiKeyForm form={form} saveButtonLabel={saveButtonLabel} validatingLabel={validatingLabel} savingLabel={savingLabel} />
      </div>

      {/* Right: Pricing table / Local info / Custom info */}
      <div className="page-col-side" style={{ height: leftHeight }}>
        <PricingTable provider={provider} pricingList={pricingList} loading={pricingLoading} />
      </div>
    </div>
  );
}
