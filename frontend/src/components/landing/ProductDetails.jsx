import { ArrowUpRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { DETAILS, screensFor } from "./productCopy";
import { PlayButton, useSlideshow } from "./Slideshow";
import { useWindows } from "./TerminalWindow";

// Websites link out; web apps have no public link, so they ask for a demo.
export const ProjectAction = ({ project, className }) => {
  const { openWindow } = useWindows();
  const id = `project-${project.slug}`;
  return project.url ? (
    <a href={project.url} target="_blank" rel="noreferrer" data-testid={`${id}-live`} className={className}>
      Visit live site
      <ArrowUpRight className="h-4 w-4" />
    </a>
  ) : (
    // openWindow leaves the fullscreen view first, then scrolls to the form.
    <a
      href="#contact"
      onClick={(e) => {
        e.preventDefault();
        openWindow("contact");
      }}
      data-testid={`${id}-demo`}
      className={className}
    >
      Ask us for a demo
      <ArrowUpRight className="h-4 w-4" />
    </a>
  );
};

export const ProductDetails = ({ project }) => {
  const { headline, pitch, features } = DETAILS[project.slug];
  const screens = screensFor(project);
  const { ref, index, setIndex, playing, setPlaying } = useSlideshow(screens.map((item) => item.src));
  const screen = screens[index];
  // Choosing a picture by hand stops the auto-play, so it stays put.
  const show = (i) => {
    setPlaying(false);
    setIndex((i + screens.length) % screens.length);
  };

  return (
    <div data-testid={`project-${project.slug}-details`} className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8">
      <h3 className="section-title">{headline}</h3>
      <p className="mt-3 max-w-[68ch] text-lg">{pitch}</p>
      <ProjectAction project={project} className="btn-primary mt-5" />

      <figure ref={ref} className="mt-8">
        <div className="slide" style={{ backgroundColor: project.frame }}>
          <img key={index} src={screen.src} alt={`${project.title}: ${screen.caption}`} data-testid="slide-image" />
        </div>
        <figcaption className="mt-3 flex items-center gap-3">
          <button type="button" onClick={() => show(index - 1)} aria-label="Previous picture" className="btn-ghost p-2">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <p aria-live={playing ? "off" : "polite"} className="flex-1 text-center">
            {screen.caption}
            <span className="ml-2 whitespace-nowrap text-sm text-dim">
              {index + 1} of {screens.length}
            </span>
          </p>
          <button type="button" onClick={() => show(index + 1)} aria-label="Next picture" data-testid="slide-next" className="btn-ghost p-2">
            <ChevronRight className="h-5 w-5" />
          </button>
          <PlayButton playing={playing} setPlaying={setPlaying} label="slideshow" />
        </figcaption>
        {project.note && <p className="mt-2 text-center text-sm text-dim">{project.note}</p>}
      </figure>

      <ul className="mt-4 flex flex-wrap justify-center gap-3">
        {screens.map((item, i) => (
          <li key={item.caption}>
            <button
              type="button"
              onClick={() => show(i)}
              aria-label={item.caption}
              aria-current={i === index}
              data-testid={`thumb-${i}`}
              className="thumb"
            >
              <img src={item.src} alt="" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>

      <h4 className="mt-12 font-heading text-2xl font-bold">{project.inProgress ? "What we are building" : "What you get"}</h4>
      <div className="mt-5 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((group) => (
          <div key={group.title}>
            <h5 className="font-heading text-lg font-bold">{group.title}</h5>
            <ul className="mt-2 space-y-2">
              {group.points.map((point) => (
                <li key={point} className="flex gap-2.5 text-dim">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-crimson-light" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-ash-600 pt-6">
        <p className="text-lg font-medium">Want something like this for your business?</p>
        <ProjectAction project={project} className="btn-primary" />
      </div>
    </div>
  );
};
