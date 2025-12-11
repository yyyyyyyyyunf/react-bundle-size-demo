import { Button } from "../widgets/button";
import { AppleLogo } from "../icons/logos/apple-logo";
import { GithubLogo } from "../icons/logos/github-logo";
import { GoogleLogo } from "../icons/logos/google-logo";

const socialProviders = [
  {
    id: "google",
    name: "Google",
    icon: GoogleLogo,
  },
  {
    id: "apple",
    name: "Apple",
    icon: AppleLogo,
  },
  {
    id: "github",
    name: "GitHub",
    icon: GithubLogo,
  },
];

export const SocialSignIn = () => {
  const handleSocialSignIn = (provider: string) => {

  };

  return (
    <div className="flex flex-col gap-3">
      {socialProviders.map((provider) => (
        <Button
          key={provider.id}
          variant="secondary"
          className="w-full flex items-center justify-center gap-2"
          onClick={() => handleSocialSignIn(provider.id)}
        >
          <provider.icon className="w-5 h-5" />
          <span>使用 {provider.name} 登录</span>
        </Button>
      ))}
    </div>
  );
};

