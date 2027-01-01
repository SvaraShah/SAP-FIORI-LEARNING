
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (Controller, Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("project1.controller.View2", {

        onInit() {
            // Initialize the product model
            this.oProductModel =
                this.getOwnerComponent().getModel("products");

            this.getOwnerComponent().getRouter()
                .getRoute("RouteView2")
                .attachPatternMatched(this._onRouteMatched, this);
        },

        _onRouteMatched(oEvent) {
            const oQuery = oEvent.getParameter("arguments")["?query"] || {};
            const sProductName = oQuery.product;
            const oTable = this.byId("productTableeeeeee");
            const oItemsBinding = oTable.getBinding("items");
            const aFilters = sProductName ? [
                new Filter("Name", FilterOperator.EQ, sProductName)
            ] : [];

            oItemsBinding.filter(aFilters);
            this.byId("productTableTitle").setText(
                sProductName ? `${sProductName} Details` : "Product List"
            );
        },

        onNavBack() {
            this.getOwnerComponent().getRouter().navTo("RouteView1", {}, true);
        }

    });
});
