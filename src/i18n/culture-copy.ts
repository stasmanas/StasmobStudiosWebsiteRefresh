import { useTranslation } from "react-i18next";
import { studio } from "@/data/studio";

/**
 * Culture and policy copy. Keys are written as literals so the i18n check can
 * verify that every translation is used and none is missing.
 */

export const useCulturePrinciples = () => {
  const { t } = useTranslation();
  return [
    {
      key: "publish",
      title: t("culture.principle.publish.title"),
      text: t("culture.principle.publish.text"),
    },
    {
      key: "ownership",
      title: t("culture.principle.ownership.title"),
      text: t("culture.principle.ownership.text"),
    },
    {
      key: "licensing",
      title: t("culture.principle.licensing.title"),
      text: t("culture.principle.licensing.text"),
    },
    {
      key: "docs",
      title: t("culture.principle.docs.title"),
      text: t("culture.principle.docs.text"),
    },
    {
      key: "privacy",
      title: t("culture.principle.privacy.title"),
      text: t("culture.principle.privacy.text"),
    },
    {
      key: "longevity",
      title: t("culture.principle.longevity.title"),
      text: t("culture.principle.longevity.text"),
    },
  ];
};

export const useCultureInvestPoints = () => {
  const { t } = useTranslation();
  return [
    {
      key: "audit",
      title: t("culture.invest.audit.title"),
      text: t("culture.invest.audit.text"),
    },
    {
      key: "cost",
      title: t("culture.invest.cost.title"),
      text: t("culture.invest.cost.text"),
    },
    {
      key: "team",
      title: t("culture.invest.team.title"),
      text: t("culture.invest.team.text"),
    },
    {
      key: "governance",
      title: t("culture.invest.governance.title"),
      text: t("culture.invest.governance.text"),
    },
  ];
};

export const usePolicySections = () => {
  const { t } = useTranslation();
  return [
    { key: "who", title: t("policy.section.who.title"), text: t("policy.section.who.text", { email: studio.contacts.email }) },
    { key: "use", title: t("policy.section.use.title"), text: t("policy.section.use.text") },
    { key: "ip", title: t("policy.section.ip.title"), text: t("policy.section.ip.text") },
    { key: "oss", title: t("policy.section.oss.title"), text: t("policy.section.oss.text") },
    {
      key: "privacy",
      title: t("policy.section.privacy.title"),
      text: t("policy.section.privacy.text"),
    },
    {
      key: "analytics",
      title: t("policy.section.analytics.title"),
      text: t("policy.section.analytics.text"),
    },
    {
      key: "partners",
      title: t("policy.section.partners.title"),
      text: t("policy.section.partners.text"),
    },
    {
      key: "liability",
      title: t("policy.section.liability.title"),
      text: t("policy.section.liability.text"),
    },
    {
      key: "changes",
      title: t("policy.section.changes.title"),
      text: t("policy.section.changes.text"),
    },
  ];
};
