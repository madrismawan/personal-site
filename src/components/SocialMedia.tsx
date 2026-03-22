import { EmailIcon, GitHubIcon,  LinkedInIcon, MediumIcon, XIcon } from "./Icons";

export default function SocialMedia() {
    return (
        <div className="px-2 flex items-center gap-5">
            <a
                href="https://medium.com/@maderismawan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Medium"
                className="text-(--text) opacity-60 hover:opacity-100"
            >
                <MediumIcon />
            </a>

            <a
                href="mailto:rismawannugraha10@gmail.com"
                aria-label="Email"
                className="text-(--text) opacity-60 hover:opacity-100"
            >
                <EmailIcon />
            </a>

            <a
                href="https://x.com/madrismawan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="text-(--text) opacity-60 hover:opacity-100"
            >
                <XIcon />
            </a>

            {/* <a
                href="https://instagram.com/maderismawan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-(--text) opacity-60 hover:opacity-100"
            >
                <InstagramIcon />
            </a> */}

            <a
                href="https://www.linkedin.com/in/made-rismawan-37000b1b7"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-(--text) opacity-60 hover:opacity-100"
            >
                <LinkedInIcon />
            </a>

            <a
                href="https://github.com/madrismawan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-(--text) opacity-60 hover:opacity-100"
            >
                <GitHubIcon />
            </a>
        </div>
    )
}