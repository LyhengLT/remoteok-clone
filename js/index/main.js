import { displayHeaderBtns } from "./header_btns.js";
import { displayAnnouncement } from "./announcement.js";
import { displayLogoDropdown } from "./logo_dropdown.js";
import { displaySearchOptions } from "./search_options.js";
import { displayLocationOptions } from "./location_options.js";
import { displaySalary } from "./salary.js";
import { displayBenefitsOptions } from "./benefits_options.js";
import { displaySortBy } from "./sort_by.js";
import { displayFilterTags } from "./filter_tags.js";
import { displayJobsBoard1 } from "./jobs_board1.js";
import { displayPremium } from "./premium.js";
import { displayJobsBoard2 } from "./jobs_board2.js";
import { displaySubscribe } from "./subscribe.js";
import { initEvents } from "./events.js";

const headerBtnsContainer = document.querySelector('#header-btns');
const announcementContainer = document.querySelector('#announcement');
const logoDropdownContainer = document.querySelector("#logo-dropdown");
const searchDropdownContainer = document.querySelector("#search-dropdown");
const locationDropdownContainer = document.querySelector("#location-dropdown");
const salaryContainer = document.querySelector("#salary-dropdown");
const benefitsDropdownContainer = document.querySelector("#benefits-dropdown");
const sortByContainer = document.querySelector("#sort-by");
const filterTagsContainer = document.querySelector("#filter-tags");
const jobsBoard1Container = document.querySelector("#jobs-board1");
const premiumContainer = document.querySelector("#premium-banner");
const jobsBoard2Container = document.querySelector("#jobs-board2");
const subscribeContainer = document.querySelector("#subscribe");

Promise.all([
    fetch("../../data/index/header_btns.json").then(r => r.json()),
    fetch("../../data/index/announcement.json").then(r => r.json()),
    fetch("../../data/index/logo_dropdown.json").then(r => r.json()),
    fetch("../../data/index/search_options.json").then(r => r.json()),
    fetch("../../data/index/location_options.json").then(r => r.json()),
    fetch("../../data/index/salary.json").then(r => r.json()),
    fetch("../../data/index/benefits_options.json").then(r => r.json()),
    fetch("../../data/index/sort_by.json").then(r => r.json()),
    fetch("../../data/index/filter_tags.json").then(r => r.json()),
    fetch("../../data/index/jobs_board1.json").then(r => r.json()),
    fetch("../../data/index/premium.json").then(r => r.json()),
    fetch("../../data/index/jobs_board2.json").then(r => r.json()),
    fetch("../../data/index/subscribe.json").then(r => r.json())
]).then(([
    headerData, 
    announcementData, 
    logoData, 
    searchData, 
    locationData, 
    salaryData, 
    benefitsData, 
    sortByData, 
    filterTagsData, 
    jobsBoard1Data, 
    premiumData, 
    jobsBoard2Data,
    subscribeData
]) => {
    displayHeaderBtns(headerData, headerBtnsContainer);
    displayAnnouncement(announcementData, announcementContainer);
    displayLogoDropdown(logoData, logoDropdownContainer);
    displaySearchOptions(searchData, searchDropdownContainer);
    displayLocationOptions(locationData, locationDropdownContainer);
    displaySalary(salaryData, salaryContainer);
    displayBenefitsOptions(benefitsData, benefitsDropdownContainer);
    displaySortBy(sortByData, sortByContainer);
    displayFilterTags(filterTagsData, filterTagsContainer);
    displayJobsBoard1(jobsBoard1Data, jobsBoard1Container);
    displayPremium(premiumData, premiumContainer);
    displayJobsBoard2(jobsBoard2Data, jobsBoard2Container);
    displaySubscribe(subscribeData, subscribeContainer);
    initEvents();
});