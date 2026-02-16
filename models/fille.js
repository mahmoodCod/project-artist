const { v4: uuidv4 } = require('uuid');

class SiteModel {
  constructor(data) {
    this.id = data.id || uuidv4();
    this.siteTitle = data.siteTitle || "عنوان سایت من";
    
    // منو
    this.headerMenu = (data.headerMenu || []).map(item => ({
      id: item.id || uuidv4(),
      title: item.title || "عنوان منو",
      slug: item.slug || "slug-" + Date.now()
    }));

    // برندینگ
    this.branding = data.branding || {
      firstName: "نام",
      lastName: "نام خانوادگی",
      title: "عنوان حرفه‌ای"
    };

    // تماس
    this.contact = data.contact || {
      email: "",
      messagingText: ""
    };

    // صفحات
    this.pages = (data.pages || []).map(page => ({
      id: page.id || uuidv4(),
      title: page.title || "صفحه جدید",
      slug: page.slug || "page-" + Date.now(),
      content: (page.content || []).map(item => ({
        type: item.type || "text", // text | video | image | audio
        value: item.value || ""
      }))
    }));
  }

  // --- متدهای کمکی برای مدیریت صفحات ---
  
  getPage(slug) {
    return this.pages.find(p => p.slug === slug);
  }

  addPage(pageData) {
    const newPage = {
      id: uuidv4(),
      title: pageData.title,
      slug: pageData.slug,
      content: pageData.content || []
    };
    this.pages.push(newPage);

    // اضافه کردن به منو همزمان
    this.headerMenu.push({
      id: uuidv4(),
      title: newPage.title,
      slug: newPage.slug
    });

    return newPage;
  }

  updatePage(slug, updatedData) {
    const page = this.getPage(slug);
    if (!page) return null;

    page.title = updatedData.title !== undefined ? updatedData.title : page.title;
    page.slug = updatedData.slug !== undefined ? updatedData.slug : page.slug;
    page.content = updatedData.content !== undefined ? updatedData.content : page.content;

    // بروزرسانی منو (هم title هم slug)
    const menuItem = this.headerMenu.find(m => m.slug === slug);
    if (menuItem) {
      menuItem.title = page.title;
      menuItem.slug = page.slug;
    }

    return page;
  }

  deletePage(slug) {
    const index = this.pages.findIndex(p => p.slug === slug);
    if (index === -1) return false;

    this.pages.splice(index, 1);

    // حذف از منو
    this.headerMenu = this.headerMenu.filter(m => m.slug !== slug);

    return true;
  }

  /** برای ذخیره در فایل — شیء ساده بدون متد */
  getData() {
    return {
      id: this.id,
      siteTitle: this.siteTitle,
      headerMenu: this.headerMenu,
      branding: this.branding,
      contact: this.contact,
      pages: this.pages
    };
  }
}

module.exports = SiteModel;
