import { Button } from "./ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { useClickOutside } from "../hooks/useClickOutside";
import { siteContent } from "../data/content";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Menu, X, ArrowRight, ChevronRight } from "lucide-react";
import { RefObject, useRef, useState } from "react";

// Color per nav item for visual distinction
const navColors = [
  "group-hover:text-blue-500",
  "group-hover:text-emerald-500",
  "group-hover:text-violet-500",
  "group-hover:text-amber-500",
];
const navDotColors = [
  "bg-blue-500",
  "bg-emerald-500",
  "bg-violet-500",
  "bg-amber-500",
];
const navHoverBg = [
  "hover:bg-blue-500/5",
  "hover:bg-emerald-500/5",
  "hover:bg-violet-500/5",
  "hover:bg-amber-500/5",
];

export function Navbar() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState<boolean>(false);

  const mobileMenuRef = useClickOutside<HTMLDivElement>(() => {
    if (open) setOpen(false);
  });

  const { scrollY } = useScroll({
    target: ref as RefObject<HTMLDivElement>,
    offset: ["start start", "end start"],
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 100) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  });

  return (
    <header
      ref={ref}
      className="fixed w-full top-0 inset-x-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Desktop Navbar */}
      <motion.div
        animate={{
          width: visible ? "90%" : "100%",
          y: visible ? 16 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 40,
        }}
        style={{
          minWidth: "320px",
        }}
        className={`hidden lg:flex self-start items-center justify-between rounded-xl relative z-[50] mx-auto w-full ${
          visible
            ? "bg-background/95 backdrop-blur-xl py-2.5 px-5 border border-border shadow-2xl"
            : "bg-gradient-to-b from-background via-background/80 to-transparent py-4"
        }`}
      >
        <div className="flex items-center justify-between w-full">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="flex items-center space-x-1.5 cursor-pointer flex-shrink-0"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <Image
              src={siteContent.brand.logo}
              alt="ANTS Platform Logo"
              width={40}
              height={40}
              className="object-contain rounded-md dark:hidden"
              priority
            />
            <Image
              src={siteContent.brand.darkLogo}
              alt="ANTS Platform Logo"
              width={40}
              height={40}
              className="object-contain rounded-md hidden dark:block"
              priority
            />
            <span className="font-bold text-base text-foreground">
              {siteContent.brand.name}
            </span>
          </motion.div>

          {/* Center Navigation — pill-style with color accents */}
          <nav className="hidden lg:flex flex-row flex-1 absolute inset-0 items-center justify-center w-max mx-auto gap-x-0.5">
            <div className="flex items-center bg-muted/40 dark:bg-muted/20 rounded-lg p-1">
              <AnimatePresence>
                {siteContent.navigation.items.map(
                  (item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: -15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.08 * index,
                        duration: 0.3,
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => {
                          if (item.href.startsWith("#")) {
                            e.preventDefault();
                            const target = document.querySelector(item.href);
                            if (target) {
                              target.scrollIntoView({
                                behavior: "smooth",
                                block: "start",
                              });
                            }
                          }
                        }}
                        className={`group relative flex items-center gap-1.5 text-sm font-medium text-muted-foreground ${navColors[index]} ${navHoverBg[index]} transition-all duration-200 rounded-md px-3 py-1.5`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${navDotColors[index]} opacity-0 group-hover:opacity-100 transition-opacity duration-200`} />
                        {item.label}
                      </a>
                    </motion.div>
                  ),
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right Side Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.3 }}
            className="flex items-center gap-x-2.5 flex-shrink-0"
          >
            <ThemeToggle />
            <div className="hidden sm:flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                className="border-border text-foreground hover:text-foreground hover:bg-accent/60 hover:border-primary/40 transition-all duration-200 font-semibold text-sm"
                asChild
              >
                <a href={siteContent.navigation.auth.signIn.href}>
                  {siteContent.navigation.auth.signIn.label}
                </a>
              </Button>
              <Button
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 text-white border-0 font-semibold transition-all duration-200 shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/30 group text-sm"
                asChild
              >
                <a href={siteContent.navigation.auth.demo.href} className="flex items-center gap-1.5"
                  onClick={(e) => {
                    e.preventDefault();
                    const target = document.querySelector("#contact");
                    if (target) {
                      target.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }}
                >
                  {siteContent.navigation.auth.demo.label}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Mobile Navbar */}
      <motion.div
        animate={{
          y: visible ? 20 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 50,
        }}
        className={`flex relative flex-col lg:hidden w-full justify-between items-center mx-auto py-3 md:py-4 z-50 ${
          visible
            ? "bg-background/95 w-11/12 border border-border backdrop-blur-xl mx-auto rounded-2xl shadow-2xl"
            : "bg-gradient-to-b from-background via-background/80 to-transparent"
        }`}
      >
        <div className="flex items-center justify-between w-full px-4 sm:px-6">
          {/* Mobile Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.3 }}
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <Image
              src={siteContent.brand.logo}
              alt="ANTS Platform Logo"
              width={36}
              height={36}
              className="w-9 h-9 sm:w-10 sm:h-10 object-contain dark:hidden"
              priority
            />
            <Image
              src={siteContent.brand.darkLogo}
              alt="ANTS Platform Logo"
              width={36}
              height={36}
              className="w-9 h-9 sm:w-10 sm:h-10 object-contain hidden dark:block"
              priority
            />
            <span className="font-bold text-base text-foreground">
              {siteContent.brand.name}
            </span>
          </motion.div>

          {/* Mobile Action Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.3 }}
            className="flex items-center gap-1.5"
          >
            <ThemeToggle />
            <button
              onClick={() => setOpen(!open)}
              className="text-foreground p-2 hover:bg-accent rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {open ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </motion.div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              ref={mobileMenuRef}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute top-full left-0 right-0 bg-background/98 backdrop-blur-xl rounded-b-2xl shadow-xl border border-border border-t-0 overflow-hidden"
            >
              <div className="flex flex-col px-4 py-4 space-y-0.5">
                {/* Navigation Items with color dots */}
                {siteContent.navigation.items.map(
                  (navItem, idx) => (
                    <motion.div
                      key={`link=${idx}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.08 * (idx + 1),
                        duration: 0.3,
                      }}
                      className="w-full"
                    >
                      <a
                        href={navItem.href}
                        onClick={(e) => {
                          if (navItem.href.startsWith("#")) {
                            e.preventDefault();
                            const target = document.querySelector(navItem.href);
                            if (target) {
                              target.scrollIntoView({
                                behavior: "smooth",
                                block: "start",
                              });
                            }
                          }
                          setOpen(false);
                        }}
                        className={`flex items-center gap-3 text-muted-foreground hover:text-foreground ${navHoverBg[idx]} w-full px-3 py-2.5 rounded-xl transition-all duration-200 font-medium text-sm`}
                      >
                        <span className={`w-2 h-2 rounded-full ${navDotColors[idx]}`} />
                        {navItem.label}
                        <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-30" />
                      </a>
                    </motion.div>
                  ),
                )}

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                  className="w-full pt-3 mt-2 border-t border-border space-y-2"
                >
                  <Button
                    onClick={() => setOpen(false)}
                    variant="outline"
                    size="sm"
                    className="w-full border-border text-foreground hover:text-foreground hover:bg-accent/50 hover:border-primary/40 justify-center py-2.5 text-sm font-semibold"
                    asChild
                  >
                    <a href={siteContent.navigation.auth.signIn.href}>
                      {siteContent.navigation.auth.signIn.label}
                    </a>
                  </Button>

                  <Button
                    onClick={() => setOpen(false)}
                    size="sm"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white border-0 justify-center py-2.5 text-sm font-semibold shadow-lg shadow-blue-600/25"
                    asChild
                  >
                    <a
                      href={siteContent.navigation.auth.demo.href}
                      className="flex items-center gap-1.5"
                      onClick={(e) => {
                        e.preventDefault();
                        const target = document.querySelector("#contact");
                        if (target) {
                          target.scrollIntoView({ behavior: "smooth", block: "start" });
                        }
                        setOpen(false);
                      }}
                    >
                      {siteContent.navigation.auth.demo.label}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      </div>
    </header>
  );
}
