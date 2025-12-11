import { useState } from "react";

import { Button } from "../widgets/button";
import { BaseInput } from "../widgets/input/base-input";
import { InputWithIcons } from "../widgets/input/input-with-icons";
import { EyeIcon } from "../icons/eye-icon";
import { EyeOffIcon } from "../icons/eye-off-icon";

export const EmailSignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="email"
          className="text-sm font-medium blink-text-primary"
        >
          邮箱地址
        </label>
        <BaseInput
          id="email"
          type="email"
          placeholder="请输入邮箱"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="password"
          className="text-sm font-medium blink-text-primary"
        >
          密码
        </label>
        <InputWithIcons
          id="password"
          type={showPassword ? "text" : "password"}
          placeholder="请输入密码"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          after={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="blink-text-subdued hover:blink-text-primary transition-colors"
            >
              {showPassword ? (
                <EyeOffIcon className="w-5 h-5" />
              ) : (
                <EyeIcon className="w-5 h-5" />
              )}
            </button>
          }
        />
      </div>

      <div className="flex justify-end">
        <a
          href="#"
          className="text-sm blink-text-subdued hover:blink-text-primary underline hover:no-underline"
        >
          忘记密码？
        </a>
      </div>

      <Button type="submit" className="w-full mt-2">
        登录
      </Button>
    </form>
  );
};

