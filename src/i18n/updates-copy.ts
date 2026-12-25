import { useTranslation } from "react-i18next";

/** Studio update copy with literal keys so the i18n check can verify usage. */
export const useStudioUpdates = () => {
  const { t } = useTranslation();
  return [
    {
      key: "newMark",
      title: t("updates.newMark.title"),
      text: t("updates.newMark.text"),
    },
    {
      key: "culturePolicy",
      title: t("updates.culturePolicy.title"),
      text: t("updates.culturePolicy.text"),
    },
    {
      key: "releaseTwo",
      title: t("updates.releaseTwo.title"),
      text: t("updates.releaseTwo.text"),
    },
    {
      key: "advent",
      title: t("updates.advent.title"),
      text: t("updates.advent.text"),
    },
    {
      key: "trashSignal",
      title: t("updates.trashSignal.title"),
      text: t("updates.trashSignal.text"),
    },
    {
      key: "sjaskunas",
      title: t("updates.sjaskunas.title"),
      text: t("updates.sjaskunas.text"),
    },
    {
      key: "myrioramaReborn",
      title: t("updates.myrioramaReborn.title"),
      text: t("updates.myrioramaReborn.text"),
    },
    {
      key: "audiozinasTarp",
      title: t("updates.audiozinasTarp.title"),
      text: t("updates.audiozinasTarp.text"),
    },
    {
      key: "prayOnMandala",
      title: t("updates.prayOnMandala.title"),
      text: t("updates.prayOnMandala.text"),
    },
    {
      key: "releaseTwoOne",
      title: t("updates.releaseTwoOne.title"),
      text: t("updates.releaseTwoOne.text"),
    },
    {
      key: "greeting",
      title: t("updates.greeting.title"),
      text: t("updates.greeting.text"),
    },
  ];
};
