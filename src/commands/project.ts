import { PROJECT_READY_TIMEOUT_MS } from '../config';
import { toPlainData } from '../utils/eda';
import { CommandError } from '../utils/validation';

export async function getProjectInfo(): Promise<Record<string, unknown>> {
	let project = await eda.dmt_Project.getCurrentProjectInfo();
	try {
		await eda.dmt_Project.waitForReady(undefined, PROJECT_READY_TIMEOUT_MS);
		project = await eda.dmt_Project.getCurrentProjectInfo();
	} catch {
		// Compatibility with older 4.0 clients without readiness APIs.
	}
	if (!project) {
		throw new CommandError('NO_ACTIVE_PROJECT', 'No active JLCEDA project');
	}
	const document = await eda.dmt_SelectControl.getCurrentDocumentInfo();
	return {
		project: toPlainData(project),
		active_document: toPlainData(document),
	};
}
