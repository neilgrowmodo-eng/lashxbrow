// Tabbed Collapsible Content JavaScript
(function() {
  'use strict';

  // Wait for DOM to be ready
  document.addEventListener('DOMContentLoaded', function() {
    initTabbedCollapsible();
  });

  function initTabbedCollapsible() {
    const sections = document.querySelectorAll('.tabbed-collapsible-content');
    
    sections.forEach(section => {
      initTabFunctionality(section);
      initCollapsibleFunctionality(section);
    });
  }

  function initTabFunctionality(section) {
    const tabButtons = section.querySelectorAll('.tab-button');
    const tabPanels = section.querySelectorAll('.tab-panel');

    tabButtons.forEach(button => {
      button.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetTab = this.getAttribute('data-tab');
        
        // Remove active class from all tabs and panels
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanels.forEach(panel => panel.classList.remove('active'));
        
        // Add active class to clicked tab and corresponding panel
        this.classList.add('active');
        const targetPanel = document.getElementById(`tab-${targetTab}`);
        if (targetPanel) {
          targetPanel.classList.add('active');
        }
      });
    });
  }

  function initCollapsibleFunctionality(section) {
    // Handle details/summary elements for accordion functionality
    const detailsElements = section.querySelectorAll('details');
    
    detailsElements.forEach(details => {
      details.addEventListener('toggle', function() {
        // Optional: Close other accordions in the same tab when one opens
        if (this.open) {
          const currentTab = this.closest('.tab-panel');
          if (currentTab) {
            const otherDetails = currentTab.querySelectorAll('details');
            otherDetails.forEach(otherDetail => {
              if (otherDetail !== this) {
                otherDetail.open = false;
              }
            });
          }
        }
      });
    });
  }

  // Initialize on Shopify theme editor changes
  if (typeof Shopify !== 'undefined' && Shopify.theme) {
    document.addEventListener('shopify:section:load', function(event) {
      const section = event.target.querySelector('.tabbed-collapsible-content');
      if (section) {
        initTabFunctionality(section);
        initCollapsibleFunctionality(section);
      }
    });
  }
})();
