sap.ui.define(function () {
	"use strict";

	return {
		name: "QUnit test suite for the UI5 Application: de.plexdev.trafficlight",
		defaults: {
			page: "ui5://test-resources/de/plexdev/trafficlight/Test.qunit.html?testsuite={suite}&test={name}",
			qunit: {
				version: 2
			},
			sinon: {
				version: 1
			},
			ui5: {
				language: "EN",
				theme: "sap_horizon"
			},
			coverage: {
				only: "de/plexdev/trafficlight/",
				never: "test-resources/de/plexdev/trafficlight/"
			},
			loader: {
				paths: {
					"de/plexdev/trafficlight": "../"
				}
			}
		},
		tests: {
			"unit/unitTests": {
				title: "Unit tests for de.plexdev.trafficlight"
			},
			"integration/opaTests": {
				title: "Integration tests for de.plexdev.trafficlight"
			}
		}
	};
});
