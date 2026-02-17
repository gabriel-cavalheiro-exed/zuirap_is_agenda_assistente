sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'br.com.gamma.zuirapisagendaassistente',
            componentId: 'ZC_IS_AGENDA_ASSISTENTEObjectPage',
            contextPath: '/ZC_IS_AGENDA_ASSISTENTE'
        },
        CustomPageDefinitions
    );
});