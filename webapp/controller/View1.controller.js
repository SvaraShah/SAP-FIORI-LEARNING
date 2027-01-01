
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("project1.controller.View1", {

        onBarChartSelect() {
            this.getOwnerComponent().getRouter().navTo("RouteView2");
        },

        onPieChartSelect(oEvent) {
            const aSelectedData = oEvent.getParameter("data");
            const oSelectedValues = aSelectedData && aSelectedData[0] && aSelectedData[0].data;
            const sProductName = oSelectedValues && oSelectedValues.Product;

            if (typeof sProductName !== "string" || !sProductName) {
                MessageToast.show("Unable to identify the selected product");
                return;
            }

            this.getOwnerComponent().getRouter().navTo("RouteView2", {
                "?query": {
                    product: sProductName
                }
            });
        },

        onSubmitProduct() {
            const oProductModel =
                this.getOwnerComponent().getModel("products");
            const oFormData =
                oProductModel.getProperty("/newProduct");

            if (
                !oFormData.ProductId.trim() ||
                !oFormData.Name.trim() ||
                !oFormData.Description.trim() ||
                oFormData.Price === ""
            ) {
                MessageToast.show("Please fill all fields");
                return;
            }

            const nPrice = Number(oFormData.Price);
            if (!Number.isFinite(nPrice) || nPrice < 0) {
                MessageToast.show("Please enter a valid price");
                return;
            }

            const oNewProduct = {
                ProductId: oFormData.ProductId.trim(),
                Name: oFormData.Name.trim(),
                Description: oFormData.Description.trim(),
                Price: nPrice
            };
            const aProducts =
                oProductModel.getProperty("/products");

            oProductModel.setProperty("/products", [...aProducts, oNewProduct]);
            oProductModel.setProperty("/newProduct", {
                ProductId: "",
                Name: "",
                Description: "",
                Price: ""
            });

            MessageToast.show("Product added successfully!");
        }

    });
});
