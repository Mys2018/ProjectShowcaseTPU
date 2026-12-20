import { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from "usehooks-ts";
import { useLocation } from "react-router-dom";
import styles from './Catalog.module.css'
import { ProjectsHeader } from '@/widgets/projects-header';
import { MobileSearchBar } from "@/widgets/mobile-search-bar";
import { ProjectsGrid } from '@/widgets/projects-grid';
import { Filter, SearchField, useFilterStore } from '@/features/filter';
import { SwitchProjectMenu } from '@/features/switch-projects';
import { Drawer } from '@/shared/ui/drawer';
import { MOBILE_BREAKPOINT } from "@/shared/lib";
import { ROUTES } from '@/shared/config';

export const Catalog = () => {
  const location = useLocation();
  const setPage = useFilterStore(state => state.setPage);

  const isMobile = useMediaQuery(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const mainContentRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const prevPathnameRef = useRef(location.pathname);

  useEffect(() => {
    if (prevPathnameRef.current !== location.pathname) {
      prevPathnameRef.current = location.pathname;
      setPage(1);
      projectsRef.current?.scrollTo({ top: 0 });
      filterRef.current?.scrollTo({ top: 0 });
      mainContentRef.current?.scrollTo({ top: 0 });
    }
  }, [location.pathname, setPage]);

  const programmaticScrolls = useRef(new WeakSet<HTMLElement>());

  const handleScroll = (e: React.UIEvent<HTMLElement>) => {
    const target = e.currentTarget;

    if (programmaticScrolls.current.has(target)) {
      programmaticScrolls.current.delete(target);
      return;
    }

    const scrollTop = target.scrollTop;

    if (filterRef.current && target !== filterRef.current) {
      if (filterRef.current.scrollTop !== scrollTop) {
        programmaticScrolls.current.add(filterRef.current);
        filterRef.current.scrollTop = scrollTop;
      }
    }

    if (projectsRef.current && target !== projectsRef.current) {
      if (projectsRef.current.scrollTop !== scrollTop) {
        programmaticScrolls.current.add(projectsRef.current);
        projectsRef.current.scrollTop = scrollTop;
      }
    }
  };

  const renderProjectGrid = () => {
    switch (location.pathname) {
      case ROUTES.PROJECTS.RECRUITMENT: {
        return <ProjectsGrid type='recruiting' filters />
      }
      case ROUTES.PROJECTS.IN_PROGRESS: {
        return <ProjectsGrid type='in-progress' filters />
      }
      default:
        return undefined
    }
  }

  return (
    <div className={styles.mainContent} ref={mainContentRef}>
      {isMobile ? (
        <>
          <MobileSearchBar onOpenFilters={() => setIsFilterDrawerOpen(true)} />
          <Drawer
            isOpen={isFilterDrawerOpen}
            onClose={() => setIsFilterDrawerOpen(false)}
            variant="gray50"
            sheetClassName={styles.filterDrawerSheet}
          >
            <div className={styles.filterDrawerContent}>
              <div className={styles.filterDrawerBody}>
                <Filter />
              </div>
            </div>
          </Drawer>
        </>
      ) : (
        <aside className={styles.searchPart}>
          <SearchField />
        </aside>
      )}
      <aside className={styles.filterPart} ref={filterRef} onScroll={handleScroll}>
        <Filter />
      </aside>
      <div className={styles.switcherPart}>
        <SwitchProjectMenu className={styles.switcher} />
      </div>
      <section className={styles.projectHeader}>
        <ProjectsHeader />
      </section>
      <section className={styles.projectsPart} ref={projectsRef} onScroll={handleScroll}>
        {renderProjectGrid()}
      </section>
    </div>
  );
};
