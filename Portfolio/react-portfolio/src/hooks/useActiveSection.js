import { useEffect, useState } from "react";
import { selectActiveSection } from "./section-visibility";

export default function useActiveSection(sections, navigationRef) {
    const [activeId, setActiveId] = useState(sections[0][0]);

    useEffect(() => {
        const pane = document.getElementById("content");
        const navigation = navigationRef.current;
        const elements = sections.map(([id]) => document.getElementById(id)).filter(Boolean);
        if (!pane || !navigation || !elements.length) return;
        let frame = 0;

        function update() {
            frame = 0;
            const navHeight = navigation.getBoundingClientRect().height;
            pane.style.setProperty("--nav-height", `${navHeight}px`);
            const isPaneScrolling = /auto|scroll/.test(getComputedStyle(pane).overflowY);
            const top = isPaneScrolling ? Math.max(0, pane.getBoundingClientRect().top) : 0;
            const scrollingElement = isPaneScrolling ? pane : document.scrollingElement;
            const atEnd = scrollingElement.scrollHeight > scrollingElement.clientHeight
                && scrollingElement.scrollTop + scrollingElement.clientHeight >= scrollingElement.scrollHeight - 2;
            const position = top + navHeight + 32;
            const visibleSections = elements.map(element => ({ id: element.id, top: element.getBoundingClientRect().top }));
            setActiveId(selectActiveSection(visibleSections, position, atEnd));
        }

        function scheduleUpdate() {
            if (!frame) frame = requestAnimationFrame(update);
        }

        pane.addEventListener("scroll", scheduleUpdate, { passive: true });
        window.addEventListener("scroll", scheduleUpdate, { passive: true });
        window.addEventListener("resize", scheduleUpdate);
        window.addEventListener("hashchange", scheduleUpdate);
        const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(scheduleUpdate);
        for (const element of [pane, navigation, document.querySelector(".profile-sidebar"), ...elements]) {
            if (element) observer?.observe(element);
        }
        update();
        const initialSection = elements.find(element => `#${element.id}` === window.location.hash);
        if (initialSection) initialSection.scrollIntoView({ block: "start", behavior: "instant" });
        scheduleUpdate();

        return () => {
            pane.removeEventListener("scroll", scheduleUpdate);
            window.removeEventListener("scroll", scheduleUpdate);
            window.removeEventListener("resize", scheduleUpdate);
            window.removeEventListener("hashchange", scheduleUpdate);
            observer?.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [sections, navigationRef]);

    return activeId;
}
