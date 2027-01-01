
sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "project1/model/models"
], (UIComponent, JSONModel, models) => {
    "use strict";

    return UIComponent.extend("project1.Component", {

        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {

            UIComponent.prototype.init.apply(this, arguments);

            this.setModel(
                models.createDeviceModel(),
                "device"
            );

            // Load Product JSON Data
            const oProductModel = new JSONModel();

            oProductModel.loadData(
                sap.ui.require.toUrl("project1/model/products.json")
            );

            // Initialize new product form
            oProductModel.attachRequestCompleted(() => {

                oProductModel.setProperty("/newProduct", {
                    ProductId: "",
                    Name: "",
                    Description: "",
                    Price: ""
                });

            });

            this.setModel(oProductModel, "products");

            this.getRouter().initialize();

        }

    });

});
