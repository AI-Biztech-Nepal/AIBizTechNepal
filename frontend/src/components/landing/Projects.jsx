import { Images } from "lucide-react";
import { ProductDetails, ProjectAction } from "./ProductDetails";
import { DETAILS, screensFor } from "./productCopy";
import { PROJECTS } from "./projectData";
import { PlayButton, useSlideshow } from "./Slideshow";
import { TerminalWindow, useWindows } from "./TerminalWindow";

const ProjectCard = ({ project, onOpen }) => {
  const id = `project-${project.slug}`;
  // Without its own cover among the screens, the other pictures are too wide for the card, so it stays still.
  const screens = DETAILS[project.slug].ownCover === false ? [{ src: project.image }] : screensFor(project);
  const { ref, index, playing, setPlaying } = useSlideshow(screens.map((screen) => screen.src));
  return (
    <>
      <div ref={ref} className="relative shrink-0">
        <button
          type="button"
          onClick={onOpen}
          aria-label={`See screens and features of ${project.title}`}
          data-testid={`${id}-preview`}
          className={project.frame ? "shot shot-framed" : "shot"}
          style={{ backgroundColor: project.frame }}
        >
          <img key={index} src={screens[index].src} alt={`${project.title} screenshot`} width="1280" height="720" loading="lazy" />
          {project.note && (
            <span className="absolute bottom-2 right-2 z-10 rounded-md bg-ash-900/95 px-2 py-1 text-xs font-medium text-ink">
              {project.note}
            </span>
          )}
        </button>
        {screens.length > 1 && (
          <PlayButton
            playing={playing}
            setPlaying={setPlaying}
            label={`pictures of ${project.title}`}
            className="absolute bottom-2 left-2 z-10"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col px-5 py-5 sm:px-6">
        <h3 className="sr-only">{project.title}</h3>
        <p className="max-w-[65ch] text-lg">{project.desc}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-5">
          <button type="button" onClick={onOpen} data-testid={`${id}-more`} className="btn-ghost gap-2 px-4 py-2">
            <Images className="h-4 w-4" />
            See screens and features
          </button>
          <ProjectAction project={project} className="link" />
        </div>
      </div>
    </>
  );
};

const ProjectWindow = ({ project }) => {
  const { states, setWindow } = useWindows();
  const id = `project-${project.slug}`;

  return (
    <TerminalWindow id={id} title={project.title} tilt bodyClassName="flex flex-col">
      {states[id] === "max" ? (
        <ProductDetails project={project} />
      ) : (
        <ProjectCard project={project} onOpen={() => setWindow(id, "max")} />
      )}
    </TerminalWindow>
  );
};

export const Projects = () => (
  <section id="projects" data-testid="projects-section" className="shell-width section-gap scroll-mt-16">
    <h2 className="section-title">Work we have built</h2>
    <p className="mt-3 max-w-[65ch] text-lg text-dim">Select any product to see more of its screens and everything it does.</p>
    <div className="mt-10 grid gap-8 md:auto-rows-fr md:grid-cols-2">
      {PROJECTS.map((project) => (
        <ProjectWindow key={project.slug} project={project} />
      ))}
    </div>
  </section>
);
