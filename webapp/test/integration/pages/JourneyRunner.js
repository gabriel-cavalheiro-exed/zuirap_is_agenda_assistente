sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"br/com/gamma/zuirapisagendaassistente/test/integration/pages/ZC_IS_AGENDA_ASSISTENTEList",
	"br/com/gamma/zuirapisagendaassistente/test/integration/pages/ZC_IS_AGENDA_ASSISTENTEObjectPage"
], function (JourneyRunner, ZC_IS_AGENDA_ASSISTENTEList, ZC_IS_AGENDA_ASSISTENTEObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('br/com/gamma/zuirapisagendaassistente') + '/test/flp.html#app-preview',
        pages: {
			onTheZC_IS_AGENDA_ASSISTENTEList: ZC_IS_AGENDA_ASSISTENTEList,
			onTheZC_IS_AGENDA_ASSISTENTEObjectPage: ZC_IS_AGENDA_ASSISTENTEObjectPage
        },
        async: true
    });

    return runner;
});

