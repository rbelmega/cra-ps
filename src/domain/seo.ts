import type { Metadata } from "next";
import bio from "../../public/bio.json";

// Keep canonical URLs independent of preview/development host names.
export const SITE_URL = "https://www.belmeha.com";
export const AUTHOR_NAME = "Rostyslav Belmeha";
export const AUTHOR_JOB_TITLE = bio.headline;
export const HOME_TITLE = `${AUTHOR_NAME} | ${AUTHOR_JOB_TITLE}`;
export const HOME_DESCRIPTION = `${AUTHOR_JOB_TITLE} with 11+ years building product interfaces. ${bio.summary} ${bio.stack.join(", ")}.`;

export const defaultMetadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: HOME_TITLE,
	description: HOME_DESCRIPTION,
	icons: {
		icon: {
			url: "/favicon-64.png",
			type: "image/png",
			sizes: "64x64",
		},
	},
};

export const absoluteUrl = (path: string) => new URL(path, `${SITE_URL}/`).toString();

export const socialImage = {
	url: absoluteUrl("/social-preview"),
	width: 1200,
	height: 630,
	alt: HOME_TITLE,
};
