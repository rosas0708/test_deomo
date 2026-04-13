(function () {
  const labels = {
    en: {
      relatedTitle: "About Navigation"
    },
    zh: {
      relatedTitle: "关于我们导航"
    }
  };

  const sections = {
    profile: {
      icon: "fa-building",
      en: {
        title: "Company Profile",
        companyName: "Joined Link Logistics Co., Ltd.",
        lead: "",
        body: [
          "Joined Link Logistics Co., Ltd. was established in 2019 in Shenzhen, China. We focus on practical end-to-end international logistics solutions, helping customers coordinate booking, documentation alignment and cross-border delivery execution.",
          "Our core services include ocean freight, air freight, rail transport, trucking coordination, consolidation, project cargo handling, customs documentation support, warehousing coordination and cargo insurance planning.",
          "Over the years, we have built a stable partner network and a professional service team, supporting shipments from major China ports to Europe, the Americas, Australia, Southeast Asia and the Middle East."
        ]
      },
      zh: {
        title: "公司简介",
        companyName: "深圳市嘉领物流有限公司",
        lead: "",
        body: [
          "深圳市嘉领物流有限公司于2019年成立，是一家立足深圳、面向全球市场的国际货运代理企业。我们强调以可执行的运输方案为核心，通过对订舱、单证、节点与交付的协同管理，为客户提供更清晰、更可控的全流程物流服务。",
          "主要核心服务包括：海运、空运、铁路运输、散货拼箱/整箱、散杂货与滚装运输、多式联运与第三国转运、仓储协同与单证支持、货运保险等配套服务。",
          "我们持续完善合作伙伴网络与操作协同机制，覆盖中国主要港口与内陆节点，并将服务延伸至欧洲、美洲、澳洲、东南亚及中东等地区。",
          "面对的客户群体：无论您是贸易商、工厂、跨境卖家、承运人或收货人，都可以选择我们。"
        ]
      }
    },
    philosophy: {
      icon: "fa-compass",
      en: {
        title: "Service Philosophy",
        companyName: "Joined Link Logistics Co., Ltd.",
        lead: "",
        body: [
          "A reliable shipment is built early: we clarify scope, timing and risks before cutoff. Throughout execution we keep status visible and handle exceptions with practical options."
        ]
      },
      zh: {
        title: "服务理念",
        companyName: "深圳市嘉领物流有限公司",
        lead: "",
        body: [
          "一票运输能否顺利，往往在出运前期就已决定。我们更重视把业务范围、时间节点与风险点提前对齐，并在执行过程中持续跟踪、及时处理异常。"
        ]
      }
    },
    org: {
      icon: "fa-sitemap",
      en: {
        title: "Organization Structure",
        companyName: "Joined Link Logistics Co., Ltd.",
        lead: "",
        body: [
          "Our team structure is organized around shipping milestones. Each order is coordinated by customer service with operations and documentation support, and is aligned with carriers and overseas partners when needed."
        ]
      },
      zh: {
        title: "组织架构",
        companyName: "深圳市嘉领物流有限公司",
        lead: "",
        body: [
          "我们围绕运输关键节点组织团队协作。由客服统筹需求与沟通，操作团队负责提货、进仓、装运与节点把控，单证团队负责资料与合规衔接，并根据线路联动目的港合作伙伴完成交付。"
        ]
      }
    },
    partners: {
      icon: "fa-handshake-o",
      en: {
        title: "Partners",
        companyName: "Joined Link Logistics Co., Ltd.",
        lead: "",
        body: [
          "Partnership is the foundation for stable logistics. We cooperate with shipping lines, airlines, trucking providers, warehouses and overseas agents to support practical door-to-door plans."
        ]
      },
      zh: {
        title: "合作伙伴",
        companyName: "深圳市嘉领物流有限公司",
        lead: "",
        body: [
          "合作伙伴关系决定了跨境物流的可持续执行能力。我们在不同地区与多家承运人、操作资源与海外代理保持合作，以支持更稳定的舱位协调、节点交接与目的港服务。"
        ]
      }
    }
  };

  function currentLang() {
    return (document.documentElement.lang || "en").toLowerCase().startsWith("zh") ? "zh" : "en";
  }

  function currentSectionKey() {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get("section") || "profile";
    } catch (e) {
      return "profile";
    }
  }

  function fillList(id, items) {
    const el = document.getElementById(id);
    el.innerHTML = "";
    items.forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      el.appendChild(li);
    });
  }

  function fillParagraphs(id, items) {
    const el = document.getElementById(id);
    el.innerHTML = "";
    items.forEach(function (item) {
      const p = document.createElement("p");
      p.textContent = item;
      el.appendChild(p);
    });
  }

  function fillRelated(id, lang) {
    const el = document.getElementById(id);
    el.innerHTML = "";
    const activeKey = currentSectionKey();
    Object.keys(sections).forEach(function (key) {
      const section = sections[key];
      if (!section) return;
      const a = document.createElement("a");
      a.className = "service-related-link";
      if (key === activeKey) {
        a.className += " active";
      }
      a.href = "about-detail.html?section=" + key;
      a.innerHTML = '<span class="fa ' + section.icon + '" aria-hidden="true"></span><span>' + section[lang].title + "</span>";
      el.appendChild(a);
    });
  }

  function render() {
    const lang = currentLang();
    const key = currentSectionKey();
    const section = sections[key] || sections.profile;
    const data = section[lang];
    const copy = labels[lang];

    const breadcrumbHome = lang === "zh" ? "首页" : "Home";
    const breadcrumbAbout = lang === "zh" ? "关于我们" : "About Us";

    document.getElementById("about-detail-badge").textContent = breadcrumbHome + " / " + breadcrumbAbout + " / " + data.title;
    const companyNameEl = document.getElementById("about-company-name");
    if (companyNameEl) {
      if (key === "profile") {
        companyNameEl.style.display = "";
        companyNameEl.textContent = data.companyName || (lang === "zh" ? "深圳市嘉领物流有限公司" : "Joined Link Logistics Co., Ltd.");
      } else {
        companyNameEl.style.display = "none";
      }
    }

    const profileImageEl = document.getElementById("about-profile-image");
    if (profileImageEl) {
      profileImageEl.style.display = key === "profile" ? "" : "none";
    }
    document.getElementById("about-related-title").textContent = copy.relatedTitle;

    fillParagraphs("about-overview-body", data.body || []);

    fillRelated("about-related-links", lang);
    document.title = data.title + " | Joined Link Logistics";
  }

  document.addEventListener("DOMContentLoaded", function () {
    render();
    document.querySelectorAll(".lang-link").forEach(function (link) {
      link.addEventListener("click", function () {
        window.requestAnimationFrame(render);
      });
    });
  });
})();
