sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'br.com.gamma.zuirapisagendaassistente',
            componentId: 'ZC_IS_AGENDA_ASSISTENTEList',
            contextPath: '/ZC_IS_AGENDA_ASSISTENTE'
        },
        CustomPageDefinitions
    );
});