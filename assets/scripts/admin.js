const pageTitleMap = {
  dashboard: {
    title: "운영 대시보드",
    subtitle: "닥터가든 시설, 작물, 알림 현황을 한눈에 확인합니다.",
  },
  zones: {
    title: "구역 운영",
    subtitle: "구역별 환경 상태와 장비 동작을 빠르게 점검합니다.",
  },
  crops: {
    title: "작물 관리",
    subtitle: "재배 배치, 생육 단계, 수확 일정을 운영 관점에서 관리합니다.",
  },
  alerts: {
    title: "알림 센터",
    subtitle: "이상 징후, 작업 지시, 긴급 조치 요청을 우선순위로 정리합니다.",
  },
  operations: {
    title: "운영 설정",
    subtitle: "공지, 자동화 정책, 리포트 배포 기준을 관리합니다.",
  },
};

function syncShellState() {
  const sidebar = document.querySelector("[data-sidebar]");
  const content = document.querySelector("[data-content-shell]");
  const backdrop = document.querySelector("[data-backdrop]");

  if (!sidebar || !content) {
    return;
  }

  const collapsed = localStorage.getItem("doctorgarden-admin-sidebar") === "collapsed";
  if (window.innerWidth > 1023 && collapsed) {
    sidebar.classList.add("is-collapsed");
    content.classList.add("is-collapsed");
  }

  if (backdrop && window.innerWidth <= 1023) {
    backdrop.classList.remove("is-open");
  }
}

function bindSidebar() {
  const sidebar = document.querySelector("[data-sidebar]");
  const content = document.querySelector("[data-content-shell]");
  const backdrop = document.querySelector("[data-backdrop]");
  const desktopToggle = document.querySelector("[data-sidebar-toggle]");
  const mobileToggle = document.querySelector("[data-mobile-toggle]");

  if (!sidebar || !content) {
    return;
  }

  const closeMobile = () => {
    sidebar.classList.remove("is-open");
    backdrop?.classList.remove("is-open");
  };

  desktopToggle?.addEventListener("click", () => {
    if (window.innerWidth <= 1023) {
      sidebar.classList.toggle("is-open");
      backdrop?.classList.toggle("is-open");
      return;
    }

    sidebar.classList.toggle("is-collapsed");
    content.classList.toggle("is-collapsed");
    const collapsed = sidebar.classList.contains("is-collapsed");
    localStorage.setItem("doctorgarden-admin-sidebar", collapsed ? "collapsed" : "expanded");
  });

  mobileToggle?.addEventListener("click", () => {
    sidebar.classList.toggle("is-open");
    backdrop?.classList.toggle("is-open");
  });

  backdrop?.addEventListener("click", closeMobile);

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1023) {
      closeMobile();
      syncShellState();
    } else {
      sidebar.classList.remove("is-collapsed");
      content.classList.remove("is-collapsed");
    }
  });
}

function bindActiveNav() {
  const page = document.body.dataset.page;
  const pageHeader = pageTitleMap[page];
  const titleNode = document.querySelector("[data-page-title]");
  const subtitleNode = document.querySelector("[data-page-subtitle]");

  if (pageHeader && titleNode && subtitleNode) {
    titleNode.textContent = pageHeader.title;
    subtitleNode.textContent = pageHeader.subtitle;
  }

  document.querySelectorAll("[data-nav]").forEach((node) => {
    if (node.dataset.nav === page) {
      node.classList.add("is-active");
    }
  });
}

function initLogin() {
  const form = document.querySelector("[data-login-form]");
  if (!form) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    window.location.href = "./dashboard.html";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  syncShellState();
  bindSidebar();
  bindActiveNav();
  initLogin();
});
