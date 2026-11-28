// Generated from @jlceda/pro-api-types. Do not edit by hand.
export const API_CATALOG = {
	"dmt_Board": {
		"createBoard": [
			"createBoard(schematicUuid?: string, pcbUuid?: string): Promise<string | undefined>"
		],
		"modifyBoardName": [
			"modifyBoardName(originalBoardName: string, boardName: string): Promise<boolean>"
		],
		"copyBoard": [
			"copyBoard(sourceBoardName: string): Promise<string | undefined>"
		],
		"getBoardInfo": [
			"getBoardInfo(boardName: string): Promise<IDMT_BoardItem | undefined>"
		],
		"getAllBoardsInfo": [
			"getAllBoardsInfo(): Promise<Array<IDMT_BoardItem>>"
		],
		"getCurrentBoardInfo": [
			"getCurrentBoardInfo(): Promise<IDMT_BoardItem | undefined>"
		],
		"deleteBoard": [
			"deleteBoard(boardName: string): Promise<boolean>"
		]
	},
	"dmt_EditorControl": {
		"openDocument": [
			"openDocument(documentUuid: string, splitScreenId?: string): Promise<string | undefined>"
		],
		"openLibraryDocument": [
			"openLibraryDocument(libraryUuid: string, libraryType: ELIB_LibraryType.SYMBOL | ELIB_LibraryType.FOOTPRINT, uuid: string, splitScreenId?: string): Promise<string | undefined>"
		],
		"closeDocument": [
			"closeDocument(tabId: string): Promise<boolean>"
		],
		"getSplitScreenTree": [
			"getSplitScreenTree(): Promise<IDMT_EditorSplitScreenItem | undefined>"
		],
		"getSplitScreenIdByTabId": [
			"getSplitScreenIdByTabId(tabId: string): Promise<string | undefined>"
		],
		"getTabsBySplitScreenId": [
			"getTabsBySplitScreenId(splitScreenId: string): Promise<Array<IDMT_EditorTabItem>>"
		],
		"createSplitScreen": [
			"createSplitScreen(splitScreenType: EDMT_EditorSplitScreenDirection, tabId: string): Promise<{ sourceSplitScreenId: string; newSplitScreenId: string } | undefined>"
		],
		"moveDocumentToSplitScreen": [
			"moveDocumentToSplitScreen(tabId: string, splitScreenId: string): Promise<boolean>"
		],
		"activateDocument": [
			"activateDocument(tabId: string): Promise<boolean>"
		],
		"activateSplitScreen": [
			"activateSplitScreen(splitScreenId: string): Promise<boolean>"
		],
		"tileAllDocumentToSplitScreen": [
			"tileAllDocumentToSplitScreen(): Promise<boolean>"
		],
		"mergeAllDocumentFromSplitScreen": [
			"mergeAllDocumentFromSplitScreen(): Promise<boolean>"
		],
		"getCurrentRenderedAreaImage": [
			"getCurrentRenderedAreaImage(tabId?: string): Promise<Blob | undefined>"
		],
		"zoomToRegion": [
			"zoomToRegion(left: number, right: number, top: number, bottom: number, tabId?: string): Promise<boolean>"
		],
		"zoomTo": [
			"zoomTo(x?: number, y?: number, scaleRatio?: number, tabId?: string): Promise<{ left: number; right: number; top: number; bottom: number } | false>"
		],
		"zoomToAllPrimitives": [
			"zoomToAllPrimitives(tabId?: string): Promise<{ left: number; right: number; top: number; bottom: number } | false>"
		],
		"zoomToSelectedPrimitives": [
			"zoomToSelectedPrimitives(tabId?: string): Promise<{ left: number; right: number; top: number; bottom: number } | false>"
		],
		"zoom": [
			"zoom(percent: number, tabId?: string): { left: number; right: number; top: number; bottom: number } | false"
		],
		"generateIndicatorMarkers": [
			"generateIndicatorMarkers(markers: Array<IDMT_IndicatorMarkerShape>, color?: { r: number; g: number; b: number; alpha: number }, lineWidth?: number, zoom?: boolean, tabId?: string): Promise<boolean>"
		],
		"removeIndicatorMarkers": [
			"removeIndicatorMarkers(tabId?: string): Promise<boolean>"
		],
		"waitForDocumentReady": [
			"waitForDocumentReady(documentUuidOrTabId: string, timeoutMs?: number): Promise<boolean>"
		],
		"getDocumentReadyState": [
			"getDocumentReadyState(documentUuidOrTabId: string): Promise<EDMT_ProjectReadyState>"
		]
	},
	"dmt_Event": {
		"addEditorTabEventListener": [
			"addEditorTabEventListener(id: string, eventType: 'all' | EDMT_EditorTabEventType, callFn: (eventType: EDMT_EditorTabEventType, props: { documentType: EDMT_EditorDocumentType; title: string; tabId: string }) => void | Promise<void>, onlyOnce?: boolean): void"
		],
		"removeEventListener": [
			"removeEventListener(id: string): boolean"
		],
		"isEventListenerAlreadyExist": [
			"isEventListenerAlreadyExist(id: string): boolean"
		]
	},
	"dmt_Folder": {
		"createFolder": [
			"createFolder(folderName: string, teamUuid: string, parentFolderUuid?: string, description?: string): Promise<string | undefined>"
		],
		"modifyFolderName": [
			"modifyFolderName(teamUuid: string, folderUuid: string, folderName: string): Promise<boolean>"
		],
		"modifyFolderDescription": [
			"modifyFolderDescription(teamUuid: string, folderUuid: string, description?: string): Promise<boolean>"
		],
		"moveFolderToFolder": [
			"moveFolderToFolder(teamUuid: string, folderUuid: string, parentFolderUuid?: string): Promise<boolean>"
		],
		"getAllFoldersUuid": [
			"getAllFoldersUuid(teamUuid: string): Promise<Array<string>>"
		],
		"getFolderInfo": [
			"getFolderInfo(teamUuid: string, folderUuid: string): Promise<IDMT_FolderItem | undefined>"
		],
		"deleteFolder": [
			"deleteFolder(teamUuid: string, folderUuid: string): Promise<boolean>"
		]
	},
	"dmt_Panel": {
		"createPanel": [
			"createPanel(): Promise<string | undefined>"
		],
		"modifyPanelName": [
			"modifyPanelName(panelUuid: string, panelName: string): Promise<boolean>"
		],
		"copyPanel": [
			"copyPanel(panelUuid: string): Promise<string | undefined>"
		],
		"getPanelInfo": [
			"getPanelInfo(panelUuid: string): Promise<IDMT_PanelItem | undefined>"
		],
		"getAllPanelsInfo": [
			"getAllPanelsInfo(): Promise<Array<IDMT_PanelItem>>"
		],
		"getCurrentPanelInfo": [
			"getCurrentPanelInfo(): Promise<IDMT_PanelItem | undefined>"
		],
		"deletePanel": [
			"deletePanel(panelUuid: string): Promise<boolean>"
		]
	},
	"dmt_Pcb": {
		"createPcb": [
			"createPcb(boardName?: string): Promise<string | undefined>"
		],
		"modifyPcbName": [
			"modifyPcbName(pcbUuid: string, pcbName: string): Promise<boolean>"
		],
		"copyPcb": [
			"copyPcb(pcbUuid: string, boardName?: string): Promise<string | undefined>"
		],
		"getPcbInfo": [
			"getPcbInfo(pcbUuid: string): Promise<IDMT_PcbItem | undefined>"
		],
		"getAllPcbsInfo": [
			"getAllPcbsInfo(): Promise<Array<IDMT_PcbItem>>"
		],
		"getCurrentPcbInfo": [
			"getCurrentPcbInfo(): Promise<IDMT_PcbItem | undefined>"
		],
		"deletePcb": [
			"deletePcb(pcbUuid: string): Promise<boolean>"
		]
	},
	"dmt_Project": {
		"openProject": [
			"openProject(projectUuid: string): Promise<boolean>"
		],
		"createProject": [
			"createProject(projectFriendlyName: string, projectName?: string, teamUuid?: string, folderUuid?: string, description?: string, collaborationMode?: EDMT_ProjectCollaborationMode, fileFormat?: EDMT_ProjectFileFormat): Promise<string | undefined>"
		],
		"modifyProjectFriendlyName": [
			"modifyProjectFriendlyName(projectUuid: string, projectFriendlyName: string): boolean"
		],
		"modifyProjectDescription": [
			"modifyProjectDescription(projectUuid: string, description?: string): boolean"
		],
		"modifyProjectCollaborationMode": [
			"modifyProjectCollaborationMode(projectUuid: string, collaborationMode: EDMT_ProjectCollaborationMode): boolean"
		],
		"moveProject": [
			"moveProject(projectUuid: string, teamUuid: string, folderUuid?: string): boolean"
		],
		"moveProjectToFolder": [
			"moveProjectToFolder(projectUuid: string, folderUuid?: string): Promise<boolean>"
		],
		"copyProject": [
			"copyProject(sourceProjectUuid: string, targetTeamUuid?: string, targetFolderUuid?: string, newProjectFriendlyName?: string, newProjectName?: string): string | undefined"
		],
		"getAllProjectsUuid": [
			"getAllProjectsUuid(teamUuid?: string, folderUuid?: string, workspaceUuid?: string): Promise<Array<string>>"
		],
		"getProjectInfo": [
			"getProjectInfo(projectUuid: string): Promise<IDMT_BriefProjectItem | undefined>"
		],
		"getCurrentProjectInfo": [
			"getCurrentProjectInfo(): Promise<IDMT_ProjectItem | undefined>"
		],
		"deleteProject": [
			"deleteProject(projectUuid: string): boolean"
		],
		"waitForReady": [
			"waitForReady(projectUuid?: string, timeoutMs?: number): Promise<boolean>"
		],
		"getReadyState": [
			"getReadyState(projectUuid?: string): Promise<EDMT_ProjectReadyState>"
		]
	},
	"dmt_Schematic": {
		"createSchematic": [
			"createSchematic(boardName?: string): Promise<string | undefined>"
		],
		"createSchematicPage": [
			"createSchematicPage(schematicUuid: string): Promise<string | undefined>"
		],
		"modifySchematicName": [
			"modifySchematicName(schematicUuid: string, schematicName: string): Promise<boolean>"
		],
		"modifySchematicPageName": [
			"modifySchematicPageName(schematicPageUuid: string, schematicPageName: string): Promise<boolean>"
		],
		"modifySchematicPageTitleBlock": [
			"modifySchematicPageTitleBlock(showTitleBlock?: boolean, titleBlockData?: Record<string, { showTitle: boolean; showValue: boolean; value?: any }>): Promise<boolean>"
		],
		"copySchematic": [
			"copySchematic(schematicUuid: string, boardName?: string): Promise<string | undefined>"
		],
		"copySchematicPage": [
			"copySchematicPage(schematicPageUuid: string, schematicUuid?: string): Promise<string | undefined>"
		],
		"getSchematicInfo": [
			"getSchematicInfo(schematicUuid: string): Promise<IDMT_SchematicItem | undefined>"
		],
		"getSchematicPageInfo": [
			"getSchematicPageInfo(schematicPageUuid: string): Promise<IDMT_SchematicPageItem | undefined>"
		],
		"getAllSchematicsInfo": [
			"getAllSchematicsInfo(): Promise<Array<IDMT_SchematicItem>>"
		],
		"getAllSchematicPagesInfo": [
			"getAllSchematicPagesInfo(): Promise<Array<IDMT_SchematicPageItem>>"
		],
		"getCurrentSchematicAllSchematicPagesInfo": [
			"getCurrentSchematicAllSchematicPagesInfo(): Promise<Array<IDMT_SchematicPageItem>>"
		],
		"getCurrentSchematicInfo": [
			"getCurrentSchematicInfo(): Promise<IDMT_SchematicItem | undefined>"
		],
		"getCurrentSchematicPageInfo": [
			"getCurrentSchematicPageInfo(): Promise<IDMT_SchematicPageItem | undefined>"
		],
		"reorderSchematicPages": [
			"reorderSchematicPages(schematicUuid: string, schematicPageItemsArray: Array<IDMT_SchematicPageItem>): Promise<boolean>"
		],
		"deleteSchematic": [
			"deleteSchematic(schematicUuid: string): Promise<boolean>"
		],
		"deleteSchematicPage": [
			"deleteSchematicPage(schematicPageUuid: string): Promise<boolean>"
		]
	},
	"dmt_SelectControl": {
		"getCurrentDocumentInfo": [
			"getCurrentDocumentInfo(): Promise<IDMT_EditorDocumentItem | undefined>"
		]
	},
	"dmt_SourceBoard": {
		"addBoard": [
			"addBoard(options: IDMT_SourceBoardAddOptions): Promise<TSCH_SourceResult<IDMT_SourceBoardAddResult>>"
		],
		"getBoard": [
			"getBoard(options: IDMT_SourceBoardGetOptions): Promise<TSCH_SourceResult<IDMT_BoardItem>>"
		],
		"getAllBoards": [
			"getAllBoards(options: IDMT_SourceBoardGetAllOptions): Promise<TSCH_SourceResult<Array<IDMT_BoardItem>>>"
		],
		"removeBoard": [
			"removeBoard(options: IDMT_SourceBoardRemoveOptions): Promise<TSCH_SourceResult<IDMT_SourceBoardRemoveResult>>"
		]
	},
	"dmt_SourcePcb": {
		"addPcb": [
			"addPcb(options: IDMT_SourcePcbAddOptions): Promise<TSCH_SourceResult<IDMT_SourcePcbAddResult>>"
		],
		"updatePcb": [
			"updatePcb(options: IDMT_SourcePcbUpdateOptions): Promise<TSCH_SourceResult<IDMT_SourcePcbUpdateResult>>"
		],
		"removePcb": [
			"removePcb(options: IDMT_SourcePcbRemoveOptions): Promise<TSCH_SourceResult<IDMT_SourcePcbRemoveResult>>"
		]
	},
	"dmt_SourceProject": {
		"virtualOpenProject": [
			"virtualOpenProject(options: IDMT_SourceProjectVirtualOpenOptions): Promise<TSCH_SourceResult<IDMT_SourceProjectVirtualOpenResult>>"
		],
		"closeVirtualProject": [
			"closeVirtualProject(options: IDMT_SourceProjectCloseVirtualOptions): Promise<TSCH_SourceResult<IDMT_SourceProjectCloseVirtualResult>>"
		],
		"getAllVirtualOpenedProjects": [
			"getAllVirtualOpenedProjects(): Promise<TSCH_SourceResult<Array<IDMT_SourceProjectVirtualOpenedItem>>>"
		]
	},
	"dmt_SourceSchematic": {
		"updatePage": [
			"updatePage(options: IDMT_SourceSchematicUpdatePageOptions): Promise<TSCH_SourceResult<IDMT_SourceSchematicUpdatePageResult>>"
		],
		"addSchematic": [
			"addSchematic(options: IDMT_SourceSchematicAddSchematicOptions): Promise<TSCH_SourceResult<IDMT_SourceSchematicAddSchematicResult>>"
		],
		"addPage": [
			"addPage(options: IDMT_SourceSchematicAddPageOptions): Promise<TSCH_SourceResult<IDMT_SourceSchematicAddPageResult>>"
		],
		"removeSchematic": [
			"removeSchematic(options: IDMT_SourceSchematicRemoveSchematicOptions): Promise<TSCH_SourceResult<IDMT_SourceSchematicRemoveSchematicResult>>"
		],
		"removePage": [
			"removePage(options: IDMT_SourceSchematicRemovePageOptions): Promise<TSCH_SourceResult<IDMT_SourceSchematicRemovePageResult>>"
		]
	},
	"dmt_Team": {
		"getAllTeamsInfo": [
			"getAllTeamsInfo(): Promise<Array<IDMT_TeamItem>>"
		],
		"getAllInvolvedTeamInfo": [
			"getAllInvolvedTeamInfo(): Promise<Array<IDMT_TeamItem>>"
		],
		"getCurrentTeamInfo": [
			"getCurrentTeamInfo(): Promise<IDMT_TeamItem | undefined>"
		]
	},
	"dmt_Workspace": {
		"getAllWorkspacesInfo": [
			"getAllWorkspacesInfo(): Promise<Array<IDMT_WorkspaceItem>>"
		],
		"toggleToWorkspace": [
			"toggleToWorkspace(workspaceUuid?: string): Promise<boolean>"
		],
		"getCurrentWorkspaceInfo": [
			"getCurrentWorkspaceInfo(): Promise<IDMT_WorkspaceItem | undefined>"
		]
	},
	"lib_3DModel": {
		"create": [
			"create(libraryUuid: string, modelFile: Blob, classification?: ILIB_ClassificationIndex | Array<string>, unit?: ESYS_Unit.MILLIMETER | ESYS_Unit.CENTIMETER | ESYS_Unit.METER | ESYS_Unit.MIL | ESYS_Unit.INCH): Promise<Array<string> | undefined>"
		],
		"delete": [
			"delete(modelUuid: string, libraryUuid: string): Promise<boolean | undefined>"
		],
		"modify": [
			"modify(modelUuid: string, libraryUuid: string, modelName?: string, classification?: ILIB_ClassificationIndex | Array<string> | null, description?: string | null): Promise<boolean>"
		],
		"get": [
			"get(modelUuid: string, libraryUuid?: string): Promise<ILIB_3DModelItem | undefined>"
		],
		"copy": [
			"copy(modelUuid: string, libraryUuid: string, targetLibraryUuid: string, targetClassification?: ILIB_ClassificationIndex | Array<string>, newModelName?: string): Promise<string | undefined>"
		],
		"search": [
			"search(key: string, libraryUuid?: string, classification?: ILIB_ClassificationIndex | Array<string>, itemsOfPage?: number, page?: number): Promise<Array<ILIB_3DModelSearchItem>>"
		]
	},
	"lib_Cbb": {
		"create": [
			"create(libraryUuid: string, cbbName: string, classification?: ILIB_ClassificationIndex | Array<string>, description?: string): Promise<string | undefined>"
		],
		"delete": [
			"delete(cbbUuid: string, libraryUuid: string): Promise<boolean | undefined>"
		],
		"modify": [
			"modify(cbbUuid: string, libraryUuid: string, cbbName?: string, classification?: ILIB_ClassificationIndex | Array<string> | null, description?: string | null): Promise<boolean>"
		],
		"get": [
			"get(cbbUuid: string, libraryUuid?: string): Promise<ILIB_CbbItem | undefined>"
		],
		"copy": [
			"copy(cbbUuid: string, libraryUuid: string, targetLibraryUuid: string, targetClassification?: ILIB_ClassificationIndex | Array<string>, newCbbName?: string): Promise<string | undefined>"
		],
		"search": [
			"search(key: string, libraryUuid?: string, classification?: ILIB_ClassificationIndex | Array<string>, itemsOfPage?: number, page?: number): Promise<Array<ILIB_CbbSearchItem>>"
		],
		"openProjectInEditor": [
			"openProjectInEditor(cbbUuid: string, libraryUuid: string): Promise<boolean>"
		],
		"openSymbolInEditor": [
			"openSymbolInEditor(cbbUuid: string, libraryUuid: string, splitScreenId?: string): Promise<string | undefined>"
		]
	},
	"lib_Classification": {
		"createPrimary": [
			"createPrimary(libraryUuid: string, libraryType: ELIB_LibraryType, primaryClassificationName: string): Promise<ILIB_ClassificationIndex | undefined>"
		],
		"createSecondary": [
			"createSecondary(libraryUuid: string, libraryType: ELIB_LibraryType, primaryClassificationUuid: string, secondaryClassificationName: string): Promise<ILIB_ClassificationIndex | undefined>"
		],
		"getIndexByName": [
			"getIndexByName(libraryUuid: string, libraryType: ELIB_LibraryType, primaryClassificationName: string, secondaryClassificationName?: string): Promise<ILIB_ClassificationIndex | undefined>"
		],
		"getNameByUuid": [
			"getNameByUuid(libraryUuid: string, libraryType: ELIB_LibraryType, primaryClassificationUuid: string, secondaryClassificationUuid?: string): Promise<{ primaryClassificationName: string; secondaryClassificationName?: string | undefined } | undefined>"
		],
		"getNameByIndex": [
			"getNameByIndex(classificationIndex: ILIB_ClassificationIndex): Promise<{ primaryClassificationName: string; secondaryClassificationName?: string | undefined } | undefined>"
		],
		"getAllClassificationTree": [
			"getAllClassificationTree(libraryUuid: string, libraryType: ELIB_LibraryType): Promise<Array<{ name: string; uuid: string; children?: Array<{ name: string; uuid: string }> | undefined }>>"
		],
		"deleteByUuid": [
			"deleteByUuid(libraryUuid: string, classificationUuid: string): Promise<boolean>"
		],
		"deleteByIndex": [
			"deleteByIndex(classificationIndex: ILIB_ClassificationIndex): Promise<boolean>"
		],
		"createClassification": [
			"createClassification(libraryUuid: string, libraryType: ELIB_LibraryType, classificationNames: Array<string>): Promise<boolean>"
		],
		"deleteClassification": [
			"deleteClassification(libraryUuid: string, libraryType: ELIB_LibraryType, classificationNames: Array<string>): Promise<boolean>"
		],
		"getClassificationTree": [
			"getClassificationTree(libraryUuid: string, libraryType: ELIB_LibraryType): Promise<Array<ILIB_ClassificationNode>>"
		]
	},
	"lib_Device": {
		"create": [
			"create(libraryUuid: string, deviceName: string, classification?: ILIB_ClassificationIndex | Array<string>, association?: { symbolType?: ELIB_SymbolType; symbolUuid?: string; symbol?: { uuid: string; libraryUuid: string }; footprintUuid?: string; footprint?: { uuid: string; libraryUuid: string }; /** * 绑定的全部符号 * * @remarks * 与 `symbol` / `symbolUuid` 同时给出时以本字段为准；纯文本项（只给 `name`）将按优先库路径匹配 * * ADD since EDA v5 */ symbols?: Array<ILIB_DeviceSymbolAssociationItem>; /** * 绑定的全部封装 * * @remarks * 与 `footprint` / `footprintUuid` 同时给出时以本字段为准；允许为空数组以显式解绑全部封装 * * ADD since EDA v5 */ footprints?: Array<ILIB_DeviceFootprintAssociationItem>; model3D?: { uuid: string; libraryUuid: string }; imageData?: File | Blob; }, description?: string, property?: ILIB_DeviceExtendPropertyItem): Promise<string | undefined>"
		],
		"delete": [
			"delete(deviceUuid: string, libraryUuid: string): Promise<boolean | undefined>"
		],
		"modify": [
			"modify(deviceUuid: string, libraryUuid: string, deviceName?: string, classification?: ILIB_ClassificationIndex | Array<string> | null, association?: { symbolUuid?: string; symbol?: { uuid: string; libraryUuid: string }; footprintUuid?: string | null; footprint?: { uuid: string; libraryUuid: string } | null; /** * 重设绑定的全部符号 * * @remarks * 给出时**整表替换**原有符号绑定（不是增量追加），数组顺序即展示顺序； * `isPrimary` 为 `true` 的项成为主符号。传空数组表示清除全部符号绑定。 * 纯文本项（只给 `name`）将按优先库路径匹配 * * ADD since EDA v5 */ symbols?: Array<ILIB_DeviceSymbolAssociationItem> | null; /** * 重设绑定的全部封装 * * @remarks * 给出时**整表替换**原有封装绑定；传 `null` 或空数组表示清除全部封装绑定 * * ADD since EDA v5 */ footprints?: Array<ILIB_DeviceFootprintAssociationItem> | null; model3D?: { uuid: string; libraryUuid: string } | null; imageData?: File | Blob | null; }, description?: string | null, property?: { name?: string | null; designator?: string; addIntoBom?: boolean; addIntoPcb?: boolean; net?: string; manufacturer?: string | null; manufacturerId?: string | null; supplier?: string | null; supplierId?: string | null; otherProperty?: Record<string, boolean | number | string | undefined | null> }): Promise<boolean>"
		],
		"get": [
			"get(deviceUuid: string, libraryUuid?: string): Promise<ILIB_DeviceItem | undefined>"
		],
		"copy": [
			"copy(deviceUuid: string, libraryUuid: string, targetLibraryUuid: string, targetClassification?: ILIB_ClassificationIndex | Array<string>, newDeviceName?: string): Promise<string | undefined>"
		],
		"search": [
			"search(key: string, libraryUuid?: string, classification?: ILIB_ClassificationIndex | Array<string>, symbolType?: ELIB_SymbolType, itemsOfPage?: number, page?: number): Promise<Array<ILIB_DeviceSearchItem>>"
		],
		"searchByProperties": [
			"searchByProperties(properties: ILIB_DevicePropertiesForSearch, libraryUuid?: string, classification?: Array<string>, symbolType?: ELIB_SymbolType, itemsOfPage?: number, page?: number): Promise<Array<ILIB_DeviceSearchItem>>"
		],
		"getByLcscIds": [
			"getByLcscIds(lcscIds: string, libraryUuid?: string, allowMultiMatch?: T): Promise<T extends true ? Array<ILIB_DeviceSearchItem> : ILIB_DeviceSearchItem | undefined>",
			"getByLcscIds(lcscIds: Array<string>, libraryUuid?: string, allowMultiMatch?: boolean): Promise<Array<ILIB_DeviceSearchItem>>"
		],
		"searchBySupplierPart": [
			"searchBySupplierPart(lcscIds: string | Array<string>, libraryUuid?: string, allowMultiMatch?: boolean): Promise<Array<ILIB_DeviceSearchItem>>"
		],
		"fetchSupplierPartDevices": [
			"fetchSupplierPartDevices(supplierParts: Array<string>, libraryUuid?: string): Promise<Array<{ [key: string]: any }>>"
		],
		"mapSupplierPartDevice": [
			"mapSupplierPartDevice(device: { [key: string]: any }, deviceLibraryUuid: string, ordinal: number): ILIB_DeviceSearchItem"
		]
	},
	"lib_Footprint": {
		"create": [
			"create(libraryUuid: string, footprintName: string, classification?: ILIB_ClassificationIndex | Array<string>, description?: string, otherProperty?: Record<string, boolean | number | string | undefined>, model3D?: { name: string; uuid: string; libraryUuid: string }): Promise<string | undefined>"
		],
		"delete": [
			"delete(footprintUuid: string, libraryUuid: string): Promise<boolean | undefined>"
		],
		"modify": [
			"modify(footprintUuid: string, libraryUuid: string, footprintName?: string, classification?: ILIB_ClassificationIndex | Array<string> | null, description?: string | null, otherProperty?: Record<string, boolean | number | string | undefined | null>, model3D?: { name: string; uuid: string; libraryUuid: string }): Promise<boolean>"
		],
		"updateDocumentSource": [
			"updateDocumentSource(footprintUuid: string, libraryUuid: string, documentSource: string): Promise<boolean | undefined>"
		],
		"getDocumentSource": [
			"getDocumentSource(footprintUuid: string, libraryUuid?: string): Promise<string | undefined>"
		],
		"get": [
			"get(footprintUuid: string, libraryUuid?: string): Promise<ILIB_FootprintItem | undefined>"
		],
		"copy": [
			"copy(footprintUuid: string, libraryUuid: string, targetLibraryUuid: string, targetClassification?: ILIB_ClassificationIndex | Array<string>, newFootprintName?: string): Promise<string | undefined>"
		],
		"search": [
			"search(key: string, libraryUuid?: string, classification?: ILIB_ClassificationIndex | Array<string>, itemsOfPage?: number, page?: number): Promise<Array<ILIB_FootprintSearchItem>>"
		],
		"searchByProperties": [
			"searchByProperties(properties: ILIB_FootprintPropertiesForSearch, libraryUuid?: string): Promise<Array<ILIB_FootprintSearchItem>>"
		],
		"openInEditor": [
			"openInEditor(footprintUuid: string, libraryUuid: string, splitScreenId?: string): Promise<string | undefined>"
		],
		"getRenderImage": [
			"getRenderImage(source: { footprintUuid: string; libraryUuid: string }): Promise<Blob | undefined>"
		],
		"getGeometry": [
			"getGeometry(footprintUuid: string, libraryUuid: string): Promise<ILIB_FootprintGeometry | undefined>"
		]
	},
	"lib_LibrariesList": {
		"getSystemLibraryUuid": [
			"getSystemLibraryUuid(): Promise<string | undefined>"
		],
		"getPersonalLibraryUuid": [
			"getPersonalLibraryUuid(): Promise<string | undefined>"
		],
		"getProjectLibraryUuid": [
			"getProjectLibraryUuid(): Promise<string | undefined>"
		],
		"getFavoriteLibraryUuid": [
			"getFavoriteLibraryUuid(): Promise<string | undefined>"
		],
		"getAllLibrariesList": [
			"getAllLibrariesList(): Promise<Array<ILIB_LibraryInfo>>"
		],
		"getPreferredLibraryPaths": [
			"getPreferredLibraryPaths(): Promise<Array<string>>"
		],
		"setPreferredLibraryPaths": [
			"setPreferredLibraryPaths(libraryPaths: Array<string>): Promise<boolean>"
		],
		"updateProjectLibraryBySource": [
			"updateProjectLibraryBySource(options: ILIB_ProjectLibraryUpdateOptions): Promise<ILIB_ProjectLibraryUpdateResult | undefined>"
		],
		"updateProjectLibraryByName": [
			"updateProjectLibraryByName(options: ILIB_ProjectLibraryUpdateOptions): Promise<ILIB_ProjectLibraryUpdateResult | undefined>"
		],
		"registerExtendLibrary": [
			"registerExtendLibrary(title: string, libraryFunctions: { device?: ILIB_ExtendLibraryDeviceFunctions; symbol?: ILIB_ExtendLibrarySymbolFunctions; footprint?: ILIB_ExtendLibraryFootprintFunctions; cbb?: ILIB_ExtendLibraryCbbFunctions; model3d?: ILIB_ExtendLibrary3DModelFunctions }, props?: ILIB_RegisterExtendLibraryProps): Promise<string | undefined>"
		]
	},
	"lib_PanelLibrary": {
		"create": [
			"create(libraryUuid: string, panelLibraryName: string, classification?: ILIB_ClassificationIndex | Array<string>, description?: string): Promise<string | undefined>"
		],
		"delete": [
			"delete(panelLibraryUuid: string, libraryUuid: string): Promise<boolean | undefined>"
		],
		"modify": [
			"modify(panelLibraryUuid: string, libraryUuid: string, panelLibraryName?: string, classification?: ILIB_ClassificationIndex | Array<string> | null, description?: string | null): Promise<boolean>"
		],
		"get": [
			"get(panelLibraryUuid: string, libraryUuid?: string): Promise<ILIB_PanelLibraryItem | undefined>"
		],
		"copy": [
			"copy(panelLibraryUuid: string, libraryUuid: string, targetLibraryUuid: string, targetClassification?: ILIB_ClassificationIndex | Array<string>, newPanelLibraryName?: string): Promise<string | undefined>"
		],
		"search": [
			"search(key: string, libraryUuid?: string, classification?: ILIB_ClassificationIndex | Array<string>, itemsOfPage?: number, page?: number): Promise<Array<ILIB_PanelLibrarySearchItem>>"
		],
		"openInEditor": [
			"openInEditor(panelLibraryUuid: string, libraryUuid: string, splitScreenId?: string): Promise<string | undefined>"
		]
	},
	"lib_SelectControl": {
		"getSelectedLibraryRowInfo": [
			"getSelectedLibraryRowInfo(): Promise<ILIB_LibraryItem | undefined>"
		]
	},
	"lib_SimulationModel": {
		"create": [
			"create(libraryUuid: string, model: { modelType: 'Ngspice' } & ({ modelFile: Blob; modelName?: string; modelCategory?: string; modelPin?: string } | { modelData: string; modelName?: string; modelCategory?: string; modelPin?: string }), classification?: Array<string>, description?: string): Promise<string | undefined>"
		],
		"delete": [
			"delete(simulationModelUuid: string, libraryUuid: string): Promise<boolean | undefined>"
		],
		"modify": [
			"modify(simulationModelUuid: string, libraryUuid: string, modelProps?: { modelName?: string; modelCategory?: string; modelPin?: string }, classification?: Array<string> | null, description?: string | null): Promise<boolean>"
		],
		"get": [
			"get(simulationModelUuid: string, libraryUuid?: string): Promise<ILIB_SimulationModelItem | undefined>"
		],
		"copy": [
			"copy(simulationModelUuid: string, libraryUuid: string, targetLibraryUuid: string, targetClassification?: Array<string>, newSimulationModelName?: string): Promise<string | undefined>"
		],
		"search": [
			"search(key: string, libraryUuid?: string, classification?: Array<string>, simulationModelType?: ELIB_SimulationModelType, itemsOfPage?: number, page?: number): Promise<Array<ILIB_SimulationModelSearchItem>>"
		]
	},
	"lib_Symbol": {
		"create": [
			"create(libraryUuid: string, symbolName: string, classification?: ILIB_ClassificationIndex | Array<string>, symbolType?: ELIB_SymbolType, description?: string, otherProperty?: Record<string, boolean | number | string | undefined>): Promise<string | undefined>"
		],
		"delete": [
			"delete(symbolUuid: string, libraryUuid: string): Promise<boolean | undefined>"
		],
		"modify": [
			"modify(symbolUuid: string, libraryUuid: string, symbolName?: string, classification?: ILIB_ClassificationIndex | Array<string> | null, description?: string | null, otherProperty?: Record<string, boolean | number | string | undefined | null>): Promise<boolean>"
		],
		"updateDocumentSource": [
			"updateDocumentSource(symbolUuid: string, libraryUuid: string, documentSource: string): Promise<boolean | undefined>"
		],
		"getDocumentSource": [
			"getDocumentSource(symbolUuid: string, libraryUuid?: string): Promise<string | undefined>"
		],
		"get": [
			"get(symbolUuid: string, libraryUuid?: string): Promise<ILIB_SymbolItem | undefined>"
		],
		"copy": [
			"copy(symbolUuid: string, libraryUuid: string, targetLibraryUuid: string, targetClassification?: ILIB_ClassificationIndex | Array<string>, newSymbolName?: string): Promise<string | undefined>"
		],
		"search": [
			"search(key: string, libraryUuid?: string, classification?: ILIB_ClassificationIndex | Array<string>, symbolType?: ELIB_SymbolType, itemsOfPage?: number, page?: number): Promise<Array<ILIB_SymbolSearchItem>>"
		],
		"searchByProperties": [
			"searchByProperties(properties: ILIB_SymbolPropertiesForSearch, libraryUuid?: string): Promise<Array<ILIB_SymbolSearchItem>>"
		],
		"openInEditor": [
			"openInEditor(symbolUuid: string, libraryUuid: string, splitScreenId?: string): Promise<string | undefined>"
		],
		"getRenderImage": [
			"getRenderImage(source: { symbolUuid: string; libraryUuid: string; subPartName?: string }): Promise<Blob | undefined>"
		],
		"getGeometry": [
			"getGeometry(symbolUuid: string, libraryUuid: string, subPartName?: string): Promise<ILIB_SymbolGeometry | undefined>"
		]
	},
	"pcb_Document": {
		"importChanges": [
			"importChanges(uuid?: string): Promise<boolean>"
		],
		"importAutoRouteJsonFile": [
			"importAutoRouteJsonFile(autoRouteFile: File): Promise<boolean>"
		],
		"importAutoRouteSesFile": [
			"importAutoRouteSesFile(autoRouteFile: File): Promise<boolean>"
		],
		"importAutoLayoutJsonFile": [
			"importAutoLayoutJsonFile(autoLayoutFile: File): Promise<boolean>"
		],
		"save": [
			"save(): Promise<boolean>"
		],
		"getCalculatingRatlineStatus": [
			"getCalculatingRatlineStatus(): Promise<EPCB_DocumentRatlineCalculatingActiveStatus | undefined>"
		],
		"startCalculatingRatline": [
			"startCalculatingRatline(): Promise<boolean>"
		],
		"stopCalculatingRatline": [
			"stopCalculatingRatline(): Promise<boolean>"
		],
		"startCanvasUpdateCalculation": [
			"startCanvasUpdateCalculation(): Promise<boolean>"
		],
		"stopCanvasUpdateCalculation": [
			"stopCanvasUpdateCalculation(): Promise<boolean>"
		],
		"getCanvasUpdateCalculationStatus": [
			"getCanvasUpdateCalculationStatus(): Promise<EPCB_DocumentCanvasUpdateCalculationActiveStatus | undefined>"
		],
		"triggerCanvasUpdateCalculation": [
			"triggerCanvasUpdateCalculation(): Promise<boolean>"
		],
		"convertCanvasOriginToDataOrigin": [
			"convertCanvasOriginToDataOrigin(x: number, y: number): Promise<{ x: number; y: number }>"
		],
		"convertDataOriginToCanvasOrigin": [
			"convertDataOriginToCanvasOrigin(x: number, y: number): Promise<{ x: number; y: number }>"
		],
		"getCanvasOrigin": [
			"getCanvasOrigin(): Promise<{ offsetX: number; offsetY: number }>"
		],
		"setCanvasOrigin": [
			"setCanvasOrigin(offsetX: number, offsetY: number): Promise<boolean>"
		],
		"navigateToCoordinates": [
			"navigateToCoordinates(x: number, y: number): Promise<boolean>"
		],
		"navigateToRegion": [
			"navigateToRegion(left: number, right: number, top: number, bottom: number): Promise<boolean>"
		],
		"getPrimitiveAtPoint": [
			"getPrimitiveAtPoint(x: number, y: number): Promise<IPCB_Primitive | undefined>"
		],
		"getPrimitivesInRegion": [
			"getPrimitivesInRegion(left: number, right: number, top: number, bottom: number, leftToRight?: boolean): Promise<Array<IPCB_Primitive>>"
		],
		"zoomToBoardOutline": [
			"zoomToBoardOutline(): Promise<boolean>"
		],
		"getCurrentFilterConfiguration": [
			"getCurrentFilterConfiguration(): Promise<Record<string, any> | undefined>"
		],
		"clearRouting": [
			"clearRouting(type?: 'all' | 'net' | 'connection'): Promise<boolean>"
		],
		"autoRouting": [
			"autoRouting(props?: IPCB_AutoRoutingProps): Promise<IPCB_AutoRoutingResult>"
		],
		"getAutoRoutingUserConfig": [
			"getAutoRoutingUserConfig(props?: IPCB_AutoRoutingProps): Promise<any>"
		],
		"autoLayout": [
			"autoLayout(): Promise<IPCB_AutoLayoutResult>"
		],
		"getFlipBoardState": [
			"getFlipBoardState(): Promise<boolean>"
		],
		"setFlipBoardState": [
			"setFlipBoardState(flipped: boolean): Promise<boolean>"
		],
		"startAutoRouting": [
			"startAutoRouting(props?: IPCB_AutoRoutingProps): Promise<ISYS_JobHandle>"
		],
		"startAutoLayout": [
			"startAutoLayout(): Promise<ISYS_JobHandle>"
		],
		"getAutoJobStatus": [
			"getAutoJobStatus(jobId: string): Promise<ISYS_JobStatus | undefined>"
		],
		"cancelAutoJob": [
			"cancelAutoJob(jobId: string): Promise<boolean>"
		],
		"getAutoJobLog": [
			"getAutoJobLog(jobId: string): Promise<IPCB_AutoJobSnapshot>"
		],
		"getRatlines": [
			"getRatlines(options?: IPCB_RatlineQueryOptions): Promise<IPCB_PageResult<IPCB_Ratline>>"
		],
		"beginCommandGroup": [
			"beginCommandGroup(name?: string): Promise<IPCB_CommandGroupResult>"
		],
		"commitCommandGroup": [
			"commitCommandGroup(groupId: string): Promise<boolean>"
		],
		"rollbackCommandGroup": [
			"rollbackCommandGroup(groupId: string): Promise<boolean>"
		],
		"undoLastCommandGroup": [
			"undoLastCommandGroup(): Promise<boolean>"
		],
		"redoLastCommandGroup": [
			"redoLastCommandGroup(): Promise<boolean>"
		],
		"fanout": [
			"fanout(options: IPCB_FanoutOptions): Promise<IPCB_FanoutResult>"
		]
	},
	"pcb_Drc": {
		"check": [
			"check(strict: boolean, userInterface: boolean, includeVerboseError: false): Promise<boolean>",
			"check(strict: boolean, userInterface: boolean, includeVerboseError: true): Promise<Array<any>>"
		],
		"getRealTimeDrcStatus": [
			"getRealTimeDrcStatus(): Promise<boolean>"
		],
		"startRealTimeDrc": [
			"startRealTimeDrc(): Promise<boolean>"
		],
		"stopRealTimeDrc": [
			"stopRealTimeDrc(): Promise<boolean>"
		],
		"getCurrentRuleConfigurationName": [
			"getCurrentRuleConfigurationName(): Promise<string | undefined>"
		],
		"getCurrentRuleConfiguration": [
			"getCurrentRuleConfiguration(): Promise<Record<string, any> | undefined>"
		],
		"getRuleConfiguration": [
			"getRuleConfiguration(configurationName: string): Promise<Record<string, any> | undefined>"
		],
		"getAllRuleConfigurations": [
			"getAllRuleConfigurations(includeSystem?: boolean): Promise<Array<Record<string, any>>>"
		],
		"saveRuleConfiguration": [
			"saveRuleConfiguration(ruleConfiguration: Record<string, any>, configurationName: string, allowOverwrite?: boolean): Promise<boolean>"
		],
		"renameRuleConfiguration": [
			"renameRuleConfiguration(originalConfigurationName: string, configurationName: string): Promise<boolean>"
		],
		"deleteRuleConfiguration": [
			"deleteRuleConfiguration(configurationName: string): Promise<boolean>"
		],
		"getDefaultRuleConfigurationName": [
			"getDefaultRuleConfigurationName(): Promise<string | undefined>"
		],
		"setAsDefaultRuleConfiguration": [
			"setAsDefaultRuleConfiguration(configurationName: string): Promise<boolean>"
		],
		"overwriteCurrentRuleConfiguration": [
			"overwriteCurrentRuleConfiguration(ruleConfiguration: Record<string, any>): Promise<boolean>"
		],
		"getNetRules": [
			"getNetRules(): Promise<Array<Record<string, any>>>"
		],
		"overwriteNetRules": [
			"overwriteNetRules(netRules: Array<Record<string, any>>): Promise<boolean>"
		],
		"getNetByNetRules": [
			"getNetByNetRules(): Promise<Record<string, any>>"
		],
		"overwriteNetByNetRules": [
			"overwriteNetByNetRules(netByNetRules: Record<string, any>): Promise<boolean>"
		],
		"getRegionRules": [
			"getRegionRules(): Promise<Array<Record<string, any>>>"
		],
		"overwriteRegionRules": [
			"overwriteRegionRules(regionRules: Array<Record<string, any>>): Promise<boolean>"
		],
		"createNetClass": [
			"createNetClass(netClassName: string, nets: Array<string>, color: IPCB_EqualLengthNetGroupItem['color']): Promise<boolean>"
		],
		"deleteNetClass": [
			"deleteNetClass(netClassName: string): Promise<boolean>"
		],
		"modifyNetClassName": [
			"modifyNetClassName(originalNetClassName: string, netClassName: string): Promise<boolean>"
		],
		"addNetToNetClass": [
			"addNetToNetClass(netClassName: string, net: string | Array<string>): Promise<boolean>"
		],
		"removeNetFromNetClass": [
			"removeNetFromNetClass(netClassName: string, net: string | Array<string>): Promise<boolean>"
		],
		"getAllNetClasses": [
			"getAllNetClasses(): Promise<Array<IPCB_NetClassItem>>"
		],
		"createDifferentialPair": [
			"createDifferentialPair(differentialPairName: string, positiveNet: string, negativeNet: string): Promise<boolean>"
		],
		"deleteDifferentialPair": [
			"deleteDifferentialPair(differentialPairName: string): Promise<boolean>"
		],
		"modifyDifferentialPairName": [
			"modifyDifferentialPairName(originalDifferentialPairName: string, differentialPairName: string): Promise<boolean>"
		],
		"modifyDifferentialPairPositiveNet": [
			"modifyDifferentialPairPositiveNet(differentialPairName: string, positiveNet: string): Promise<boolean>"
		],
		"modifyDifferentialPairNegativeNet": [
			"modifyDifferentialPairNegativeNet(differentialPairName: string, negativeNet: string): Promise<boolean>"
		],
		"getAllDifferentialPairs": [
			"getAllDifferentialPairs(): Promise<Array<IPCB_DifferentialPairItem> | Record<string, any>>"
		],
		"createEqualLengthNetGroup": [
			"createEqualLengthNetGroup(equalLengthNetGroupName: string, nets: Array<string>, color: IPCB_EqualLengthNetGroupItem['color']): Promise<boolean>"
		],
		"deleteEqualLengthNetGroup": [
			"deleteEqualLengthNetGroup(equalLengthNetGroupName: string): Promise<boolean>"
		],
		"modifyEqualLengthNetGroupName": [
			"modifyEqualLengthNetGroupName(originalEqualLengthNetGroupName: string, equalLengthNetGroupName: string): Promise<boolean>"
		],
		"addNetToEqualLengthNetGroup": [
			"addNetToEqualLengthNetGroup(equalLengthNetGroupName: string, net: string | Array<string>): Promise<boolean>"
		],
		"removeNetFromEqualLengthNetGroup": [
			"removeNetFromEqualLengthNetGroup(equalLengthNetGroupName: string, net: string | Array<string>): Promise<boolean>"
		],
		"getAllEqualLengthNetGroups": [
			"getAllEqualLengthNetGroups(): Promise<Array<IPCB_EqualLengthNetGroupItem>>"
		],
		"createPadPairGroup": [
			"createPadPairGroup(padPairGroupName: string, padPairs: Array<[string, string]>): Promise<boolean>"
		],
		"deletePadPairGroup": [
			"deletePadPairGroup(padPairGroupName: string): Promise<boolean>"
		],
		"modifyPadPairGroupName": [
			"modifyPadPairGroupName(originalPadPairGroupName: string, padPairGroupName: string): Promise<boolean>"
		],
		"addPadPairToPadPairGroup": [
			"addPadPairToPadPairGroup(padPairGroupName: string, padPair: [string, string] | Array<[string, string]>): Promise<boolean>"
		],
		"removePadPairFromPadPairGroup": [
			"removePadPairFromPadPairGroup(padPairGroupName: string, padPair: [string, string] | Array<[string, string]>): Promise<boolean>"
		],
		"getAllPadPairGroups": [
			"getAllPadPairGroups(): Promise<Array<IPCB_PadPairGroupItem>>"
		],
		"getPadPairGroupMinWireLength": [
			"getPadPairGroupMinWireLength(padPairGroupName: string): Promise<Array<IPCB_PadPairMinWireLengthItem>>"
		],
		"getDrcResult": [
			"getDrcResult(): Promise<IPCB_DrcResult>"
		],
		"checkDetailed": [
			"checkDetailed(options?: IPCB_DrcCheckDetailedOptions): Promise<IPCB_DrcResult>"
		]
	},
	"pcb_RightClickMenu": {
		"getMenu": [
			"getMenu(target: EPCB_RightClickMenuTarget): Promise<Array<ISYS_RightClickMenuItem | null>>"
		],
		"insertMenuItem": [
			"insertMenuItem(target: EPCB_RightClickMenuTarget, menuItem: ISYS_RightClickMenuItem, position: ISYS_RightClickMenuItemPosition): Promise<boolean>"
		],
		"updateMenuItem": [
			"updateMenuItem(target: EPCB_RightClickMenuTarget, menuItemId: string, patch: Partial<Omit<ISYS_RightClickMenuItem, 'id'>>): Promise<boolean>"
		],
		"removeMenuItem": [
			"removeMenuItem(target: EPCB_RightClickMenuTarget, menuItemId: string): Promise<boolean>"
		],
		"replaceMenu": [
			"replaceMenu(target: EPCB_RightClickMenuTarget, menuItems: Array<ISYS_RightClickMenuItem | null>): Promise<boolean>"
		],
		"resetMenu": [
			"resetMenu(target: EPCB_RightClickMenuTarget): Promise<boolean>"
		]
	},
	"pcb_Event": {
		"addMouseEventListener": [
			"addMouseEventListener(id: string, eventType: 'all' | EPCB_MouseEventType, callFn: (eventType: EPCB_MouseEventType, props: [{ primitiveId: string; primitiveType: EPCB_PrimitiveType; net?: string; designator?: string; parentComponentPrimitiveId?: string; parentComponentDesignator?: string }]) => void | Promise<void>, onlyOnce?: boolean): void"
		],
		"addPrimitiveEventListener": [
			"addPrimitiveEventListener(id: string, eventType: 'all' | EPCB_PrimitiveEventType, callFn: (eventType: EPCB_PrimitiveEventType, props: [{ primitiveId: string; primitiveType: EPCB_PrimitiveType; net?: string; designator?: string; parentComponentPrimitiveId?: string; parentComponentDesignator?: string }]) => void | Promise<void>, onlyOnce?: boolean): void"
		],
		"addNetEventListener": [
			"addNetEventListener(id: string, eventType: 'all' | EPCB_NetEventType, callFn: (eventType: EPCB_NetEventType, props: [{ net: string }]) => void | Promise<void>, onlyOnce?: boolean): void"
		],
		"addCrossProbeSelectEventListener": [
			"addCrossProbeSelectEventListener(id: string, callFn: (props: any) => void | Promise<void>): void"
		],
		"addRealTimeDrcResultEventListener": [
			"addRealTimeDrcResultEventListener(id: string, eventType: 'all', callFn: (eventType: undefined, props: [{ drcResult: any }]) => void | Promise<void>): void"
		],
		"addRayTracerEngine3DViewClickMaterialEventListener": [
			"addRayTracerEngine3DViewClickMaterialEventListener(id: string, callFn: (props: { materialId: number; material: any }) => void | Promise<void>, onlyOnce?: boolean): void"
		],
		"addRayTracerEngine3DViewCameraChangeEventListener": [
			"addRayTracerEngine3DViewCameraChangeEventListener(id: string, callFn: (props: { position: { x: number; y: number; z: number }; rotation: { x: number; y: number; z: number }; focalLength: number }) => void | Promise<void>, onlyOnce?: boolean): void"
		],
		"addRayTracerEngineRenderProgressEventListener": [
			"addRayTracerEngineRenderProgressEventListener(id: string, callFn: (props: { loaded: boolean; sampleCount: number }) => void | Promise<void>, onlyOnce?: boolean): void"
		],
		"addImageEventListener": [
			"addImageEventListener(id: string, callFn: (message: { file?: File; source: 'toolbar' | 'paste' }) => void | Promise<void>): boolean"
		],
		"removeEventListener": [
			"removeEventListener(id: string): boolean"
		],
		"isEventListenerAlreadyExist": [
			"isEventListenerAlreadyExist(id: string): boolean"
		]
	},
	"pcb_ImageTool": {
		"startPlaceVectorImage": [
			"startPlaceVectorImage(options: { path: string; width: number; height: number; unit?: 'mm' | 'mil' }): Promise<boolean>"
		],
		"startPlaceTrueColorPicture": [
			"startPlaceTrueColorPicture(options: { imageBlob: Blob; width: number; height: number; unit?: 'mm' | 'mil'; fileName: string }): Promise<boolean>"
		],
		"processImage": [
			"processImage(file: File, options?: { maxBytes?: number; acceptableBytes?: number }): Promise<{ file: File; dataURL: string; width: number; height: number; /** * 原图实际格式（服务端 magic bytes 探测用户所选原始文件，如 `jpg` / `png` / `gif`；识别失败为空串）。 * mime 与文件名后缀不可信，需按实际格式判断的调用（如真彩可勾选判定）以本字段为准 */ actualFormat: string; /** 提示消息（服务端已内部 toast；扩展侧无需重复弹出，仅自绘提示时消费） */ msg: string; }>"
		],
		"runInsertImageCommand": [
			"runInsertImageCommand(): Promise<boolean>"
		]
	},
	"pcb_Layer": {
		"getCurrentLayer": [
			"getCurrentLayer(): Promise<IPCB_LayerItem | undefined>"
		],
		"selectLayer": [
			"selectLayer(layer: TPCB_LayersInTheSelectable): Promise<boolean>"
		],
		"setLayerVisible": [
			"setLayerVisible(layer?: TPCB_LayersInTheSelectable | Array<TPCB_LayersInTheSelectable>, setOtherLayerInvisible?: boolean): Promise<boolean>"
		],
		"setLayerInvisible": [
			"setLayerInvisible(layer?: TPCB_LayersInTheSelectable | Array<TPCB_LayersInTheSelectable>, setOtherLayerVisible?: boolean): Promise<boolean>"
		],
		"lockLayer": [
			"lockLayer(layer?: TPCB_LayersInTheSelectable | Array<TPCB_LayersInTheSelectable>): Promise<boolean>"
		],
		"unlockLayer": [
			"unlockLayer(layer?: TPCB_LayersInTheSelectable | Array<TPCB_LayersInTheSelectable>): Promise<boolean>"
		],
		"setTheNumberOfCopperLayers": [
			"setTheNumberOfCopperLayers(numberOfLayers: TPCB_NumberOfCopperLayers): Promise<boolean>"
		],
		"getTheNumberOfCopperLayers": [
			"getTheNumberOfCopperLayers(): Promise<number>"
		],
		"setLayerColorConfiguration": [
			"setLayerColorConfiguration(colorConfiguration: EPCB_LayerColorConfiguration): Promise<boolean>"
		],
		"setInactiveLayerTransparency": [
			"setInactiveLayerTransparency(transparency: number): Promise<boolean>"
		],
		"setPcbType": [
			"setPcbType(pcbType: EPCB_PcbPlateType): Promise<boolean>"
		],
		"addCustomLayer": [
			"addCustomLayer(): Promise<TPCB_LayersOfCustom | undefined>"
		],
		"removeLayer": [
			"removeLayer(layer: TPCB_LayersOfCustom): Promise<boolean>"
		],
		"modifyLayer": [
			"modifyLayer(layer: TPCB_LayersInTheSelectable, property: { name?: string; type?: TPCB_LayerTypesOfInnerLayer; color?: string; transparency?: number }): Promise<boolean>"
		],
		"getAllLayers": [
			"getAllLayers(): Promise<Array<IPCB_LayerItem>>"
		],
		"setInactiveLayerDisplayMode": [
			"setInactiveLayerDisplayMode(displayMode?: EPCB_InactiveLayerDisplayMode): Promise<boolean>"
		],
		"getCurrentPhysicalStackingConfigurationName": [
			"getCurrentPhysicalStackingConfigurationName(): Promise<string | undefined>"
		],
		"getCurrentPhysicalStackingConfiguration": [
			"getCurrentPhysicalStackingConfiguration(): Promise<IPCB_PhysicalStackingConfiguration | undefined>"
		],
		"getPhysicalStackingConfiguration": [
			"getPhysicalStackingConfiguration(configurationName: string, physicalProps?: IPCB_SubstratePhysicalProperties): Promise<IPCB_PhysicalStackingConfiguration | undefined>"
		],
		"getAllPhysicalStackingConfigurations": [
			"getAllPhysicalStackingConfigurations(physicalProps?: IPCB_SubstratePhysicalProperties): Promise<Array<IPCB_PhysicalStackingConfiguration>>"
		],
		"savePhysicalStackingConfiguration": [
			"savePhysicalStackingConfiguration(physicalStackingConfiguration: IPCB_PhysicalStackingConfiguration, configurationName: string, physicalProps?: IPCB_SubstratePhysicalProperties, allowOverwrite?: boolean): Promise<boolean>"
		],
		"renamePhysicalStackingConfiguration": [
			"renamePhysicalStackingConfiguration(originalConfigurationName: string, configurationName: string, physicalProps?: IPCB_SubstratePhysicalProperties): Promise<boolean>"
		],
		"deletePhysicalStackingConfiguration": [
			"deletePhysicalStackingConfiguration(configurationName: string, physicalProps?: IPCB_SubstratePhysicalProperties): Promise<boolean>"
		],
		"getDefaultPhysicalStackingConfigurationName": [
			"getDefaultPhysicalStackingConfigurationName(physicalProps?: IPCB_SubstratePhysicalProperties): Promise<string | undefined>"
		],
		"setAsDefaultPhysicalStackingConfiguration": [
			"setAsDefaultPhysicalStackingConfiguration(configurationName: string, physicalProps?: IPCB_SubstratePhysicalProperties): Promise<boolean>"
		],
		"overwriteCurrentPhysicalStackingConfiguration": [
			"overwriteCurrentPhysicalStackingConfiguration(physicalStackingConfiguration: IPCB_PhysicalStackingConfiguration): Promise<boolean>"
		],
		"getStackup": [
			"getStackup(): Promise<IPCB_Stackup>"
		]
	},
	"pcb_Tool": {
		"switchTool": [
			"switchTool(tool: string, params?: any): Promise<boolean>"
		]
	},
	"pcb_ManufactureData": {
		"getGerberFile": [
			"getGerberFile(fileName?: string, colorSilkscreen?: boolean, unit?: ESYS_Unit.MILLIMETER | ESYS_Unit.INCH, digitalFormat?: { integerNumber: number; decimalNumber: number }, other?: { metallicDrillingInformation: boolean; nonMetallicDrillingInformation: boolean; drillTable: boolean; flyingProbeTestingFile: boolean }, layers?: Array<{ layerId: EPCB_LayerId; isMirror: boolean }>, objects?: Array<'Pad' | 'Via' | 'Track' | 'Text' | 'Image' | 'Dimension' | 'BoardOutline' | 'BoardCutout' | 'CopperFilled' | 'SolidRegion' | 'FPCStiffener' | 'Line' | 'PlaneZone' | 'ComponentProperty' | 'ComponentSilkscreen' | 'TearDrop'>): Promise<File | undefined>"
		],
		"get3DFile": [
			"get3DFile(fileName?: string, fileType?: 'step' | 'obj', element?: Array<'Component Model' | 'Via' | 'Silkscreen' | 'Wire In Signal Layer'>, modelMode?: 'Outfit' | 'Parts', autoGenerateModels?: boolean): Promise<File | undefined>"
		],
		"get3DShellFile": [
			"get3DShellFile(fileName?: string, fileType?: 'stl' | 'step' | 'obj'): Promise<File | undefined>"
		],
		"getPickAndPlaceFile": [
			"getPickAndPlaceFile(fileName?: string, fileType?: 'xlsx' | 'csv', unit?: ESYS_Unit.MILLIMETER | ESYS_Unit.MIL): Promise<File | undefined>"
		],
		"getFlyingProbeTestFile": [
			"getFlyingProbeTestFile(fileName?: string): Promise<File | undefined>"
		],
		"getBomTemplates": [
			"getBomTemplates(): Promise<Array<string>>"
		],
		"uploadBomTemplateFile": [
			"uploadBomTemplateFile(templateFile: File, template?: string): Promise<string | undefined>"
		],
		"getBomTemplateFile": [
			"getBomTemplateFile(template: string): Promise<File | undefined>"
		],
		"deleteBomTemplate": [
			"deleteBomTemplate(template: string): Promise<boolean>"
		],
		"getBomFile": [
			"getBomFile(fileName?: string, fileType?: 'xlsx' | 'csv', template?: string, filterOptions?: Array<{ property: string; includeValue: boolean | string }>, statistics?: Array<string>, property?: Array<string>, columns?: Array<IPCB_BomPropertiesTableColumns>): Promise<File | undefined>"
		],
		"getTestPointFile": [
			"getTestPointFile(fileName?: string, fileType?: 'xlsx' | 'csv'): Promise<File | undefined>"
		],
		"getNetlistFile": [
			"getNetlistFile(fileName?: string, netlistType?: ESYS_NetlistType): Promise<File | undefined>"
		],
		"getDxfFile": [
			"getDxfFile(fileName?: string, layers?: Array<{ layerId: EPCB_LayerId; mirror: boolean }>, objects?: Array<string>): Promise<File | undefined>"
		],
		"getPdfFile": [
			"getPdfFile(fileName?: string, outputMethod?: EPCB_PdfOutputMethod, contentConfig?: { displayAttributesAsMenu: boolean; showOutlineOnly: boolean }, watermark?: { show?: boolean; content?: string; styleConfig?: { color: string; transparency: 'Opaque' | '75%' | '50%' | '25%'; font: string; fontSize: { unit: ESYS_Unit.INCH | ESYS_Unit.MIL | ESYS_Unit.MILLIMETER; value: number }; style: { bold: boolean; italic: boolean; underline: boolean }; slope: 0 | 45 | 90; denseness: 'Single' | 'Sparse' | 'Std' | 'Dense' } }, graphPageConfig?: Array<{ checked: boolean; name: string }>): Promise<File | undefined>"
		],
		"getIpcD356AFile": [
			"getIpcD356AFile(fileName?: string): Promise<File | undefined>"
		],
		"getIpc2581CFile": [
			"getIpc2581CFile(fileName?: string, fileType?: 'xml' | 'cvg' | '2581', unit?: ESYS_Unit.INCH | ESYS_Unit.MILLIMETER, oemNumber?: 'Device' | 'Manufacturer Part' | 'Supplier Part' | 'Comment'): Promise<File | undefined>"
		],
		"getOpenDatabaseDoublePlusFile": [
			"getOpenDatabaseDoublePlusFile(fileName?: string, unit?: ESYS_Unit.INCH | ESYS_Unit.MILLIMETER, otherData?: { metallizedDrilledHoles?: boolean; nonMetallizedDrilledHoles?: boolean; drillTable?: boolean; flyingProbeTestFile?: boolean }, layers?: Array<{ layerId: EPCB_LayerId; mirror: boolean }>, objects?: Array<{ objectName: string }>): Promise<File | undefined>"
		],
		"getInteractiveBomFile": [
			"getInteractiveBomFile(fileName?: string): Promise<File | undefined>"
		],
		"getDsnFile": [
			"getDsnFile(fileName?: string): Promise<File | undefined>"
		],
		"getAutoRouteJsonFile": [
			"getAutoRouteJsonFile(fileName?: string): Promise<File | undefined>"
		],
		"getAutoRouteJsonFileForJRouter": [
			"getAutoRouteJsonFileForJRouter(fileName?: string): Promise<File | undefined>"
		],
		"getAutoLayoutJsonFile": [
			"getAutoLayoutJsonFile(fileName?: string): Promise<File | undefined>"
		],
		"getAltiumDesignerFile": [
			"getAltiumDesignerFile(fileName?: string): Promise<File | undefined>"
		],
		"getPadsFile": [
			"getPadsFile(fileName?: string): Promise<File | undefined>"
		],
		"getPcbInfoFile": [
			"getPcbInfoFile(fileName?: string): Promise<File | undefined>"
		],
		"getIdxFile": [
			"getIdxFile(fileName?: string): Promise<File | undefined>"
		],
		"placeComponentsOrder": [
			"placeComponentsOrder(interactive?: boolean, ignoreWarning?: boolean): Promise<boolean>"
		],
		"placeSmtComponentsOrder": [
			"placeSmtComponentsOrder(interactive?: boolean, ignoreWarning?: boolean): Promise<boolean>"
		],
		"placePcbOrder": [
			"placePcbOrder(interactive?: boolean, ignoreWarning?: boolean): Promise<boolean>"
		],
		"place3DShellOrder": [
			"place3DShellOrder(interactive?: boolean, ignoreWarning?: boolean): Promise<boolean>"
		],
		"getManufactureData": [
			"getManufactureData(): Promise<File | undefined>"
		]
	},
	"pcb_MathPolygon": {
		"createPolygon": [
			"createPolygon(polygon: TPCB_PolygonSourceArray): IPCB_Polygon | undefined"
		],
		"createComplexPolygon": [
			"createComplexPolygon(complexPolygon: TPCB_PolygonSourceArray | Array<TPCB_PolygonSourceArray> | IPCB_Polygon | Array<IPCB_Polygon>): IPCB_ComplexPolygon | undefined"
		],
		"splitPolygon": [
			"splitPolygon(...complexPolygons: Array<IPCB_ComplexPolygon>): Array<IPCB_Polygon>"
		],
		"discretize": [
			"discretize(polygon: IPCB_Polygon | TPCB_PolygonSourceArray, options?: IPCB_DiscretizeOptions): Promise<Array<IPCB_DiscretizedPoint> | null>"
		],
		"calculateWidth": [
			"calculateWidth(complexPolygon: TPCB_PolygonSourceArray | Array<TPCB_PolygonSourceArray> | IPCB_Polygon | IPCB_ComplexPolygon): number"
		],
		"calculateHeight": [
			"calculateHeight(complexPolygon: TPCB_PolygonSourceArray | Array<TPCB_PolygonSourceArray> | IPCB_Polygon | IPCB_ComplexPolygon): number"
		],
		"calculateBBoxHeight": [
			"calculateBBoxHeight(complexPolygon: TPCB_PolygonSourceArray | Array<TPCB_PolygonSourceArray>): number"
		],
		"traceImage": [
			"traceImage(options: { imageBlob?: Blob; imageWidth?: number; imageHeight?: number; quality?: 'low' | 'high'; tolerance?: number; simplify?: number; smoothness?: number; despeckle?: number; whiteAsTransparent?: boolean; antiphase?: boolean }): Promise<{ path: string; sourcePreviewUrl: string; previewUrl: string; width: number; height: number } | undefined>"
		],
		"disposeTrace": [
			"disposeTrace(): Promise<void>"
		],
		"convertImageToComplexPolygon": [
			"convertImageToComplexPolygon(imageBlob: Blob, imageWidth: number, imageHeight: number, tolerance?: number, simplification?: number, smoothing?: number, despeckling?: number, whiteAsBackgroundColor?: boolean, inversion?: boolean): Promise<IPCB_ComplexPolygon | undefined>"
		],
		"calculateBBoxWidth": [
			"calculateBBoxWidth(complexPolygon: TPCB_PolygonSourceArray | Array<TPCB_PolygonSourceArray>): number"
		]
	},
	"pcb_Net": {
		"getAllNets": [
			"getAllNets(): Promise<Array<IPCB_NetInfo>>"
		],
		"getNet": [
			"getNet(net: string): Promise<IPCB_NetInfo | undefined>"
		],
		"getAllNetsName": [
			"getAllNetsName(): Promise<Array<string>>"
		],
		"getAllNetName": [
			"getAllNetName(): Promise<Array<string>>"
		],
		"getNetLength": [
			"getNetLength(net: string): Promise<number | undefined>"
		],
		"getNetColor": [
			"getNetColor(net: string): Promise<IPCB_NetInfo['color'] | undefined>"
		],
		"setNetColor": [
			"setNetColor(net: string, color: IPCB_NetInfo['color']): Promise<boolean>"
		],
		"getAllPrimitivesByNet": [
			"getAllPrimitivesByNet(net: string, primitiveTypes?: Array<EPCB_PrimitiveType>): Promise<Array<IPCB_Primitive>>"
		],
		"selectNet": [
			"selectNet(net: string): Promise<boolean>"
		],
		"unselectNet": [
			"unselectNet(net: string): Promise<boolean>"
		],
		"unselectAllNets": [
			"unselectAllNets(): Promise<boolean>"
		],
		"highlightNet": [
			"highlightNet(net: string): Promise<boolean>"
		],
		"unhighlightNet": [
			"unhighlightNet(net: string): Promise<boolean>"
		],
		"unhighlightAllNets": [
			"unhighlightAllNets(): Promise<boolean>"
		],
		"getNetlist": [
			"getNetlist(type?: ESYS_NetlistType): Promise<string>"
		],
		"setNetlist": [
			"setNetlist(type: ESYS_NetlistType | undefined, netlist: string): Promise<boolean>"
		]
	},
	"pcb_Primitive": {
		"getPrimitiveTypeByPrimitiveId": [
			"getPrimitiveTypeByPrimitiveId(id: string): Promise<EPCB_PrimitiveType | undefined>"
		],
		"getPrimitiveByPrimitiveId": [
			"getPrimitiveByPrimitiveId(id: string): Promise<IPCB_Primitive | undefined>"
		],
		"getPrimitivesByPrimitiveId": [
			"getPrimitivesByPrimitiveId(ids: Array<string>): Promise<Array<IPCB_Primitive>>"
		],
		"getPrimitivesBBox": [
			"getPrimitivesBBox(primitiveIds: Array<string | IPCB_Primitive>): Promise<{ minX: number; minY: number; maxX: number; maxY: number } | undefined>"
		],
		"getPrimitiveBoardLine": [
			"getPrimitiveBoardLine(primitiveId: string, layers?: Array<EPCB_LayerId>): Promise<IPCB_ComplexPolygon | undefined>"
		],
		"findPrimitives": [
			"findPrimitives(options: IPCB_FindPrimitivesOptions): Promise<IPCB_PageResult<IPCB_PrimitiveSummary>>"
		]
	},
	"pcb_PrimitiveArc": {
		"create": [
			"create(net: string, layer: TPCB_LayersOfLine, startX: number, startY: number, endX: number, endY: number, arcAngle: number, lineWidth?: number, interactiveMode?: EPCB_PrimitiveArcInteractiveMode, primitiveLock?: boolean): Promise<IPCB_PrimitiveArc | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPCB_PrimitiveArc | Array<string> | Array<IPCB_PrimitiveArc>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPCB_PrimitiveArc, property: { net?: string; layer?: TPCB_LayersOfLine; startX?: number; startY?: number; endX?: number; endY?: number; arcAngle?: number; lineWidth?: number; interactiveMode?: EPCB_PrimitiveArcInteractiveMode; primitiveLock?: boolean }): Promise<IPCB_PrimitiveArc | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPCB_PrimitiveArc | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPCB_PrimitiveArc>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(net?: string, layer?: TPCB_LayersOfLine, primitiveLock?: boolean): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(net?: string, layer?: TPCB_LayersOfLine, primitiveLock?: boolean): Promise<Array<IPCB_PrimitiveArc>>"
		]
	},
	"pcb_PrimitiveAttribute": {
		"create": [
			"create(): undefined"
		],
		"delete": [
			"delete(primitiveIds: string | IPCB_PrimitiveAttribute | Array<string> | Array<IPCB_PrimitiveAttribute>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPCB_PrimitiveAttribute, property: { layer?: TPCB_LayersOfImage; x?: number; y?: number; key?: string; value?: string; keyVisible?: boolean; valueVisible?: boolean; fontFamily?: string; fontSize?: number; lineWidth?: number; alignMode?: EPCB_PrimitiveStringAlignMode; rotation?: number; reverse?: boolean; expansion?: number; mirror?: boolean; primitiveLock?: boolean }): Promise<IPCB_PrimitiveAttribute | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPCB_PrimitiveAttribute | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPCB_PrimitiveAttribute>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(parentPrimitiveId?: string, layer?: TPCB_LayersOfImage, primitiveLock?: boolean): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(parentPrimitiveId?: string, layer?: TPCB_LayersOfImage, primitiveLock?: boolean): Promise<Array<IPCB_PrimitiveAttribute>>"
		]
	},
	"pcb_PrimitiveComponent": {
		"create": [
			"create(component: { libraryUuid: string; uuid: string } | ILIB_DeviceItem | ILIB_DeviceSearchItem | { libraryType: ELIB_LibraryType.FOOTPRINT; libraryUuid: string; uuid: string } | ILIB_FootprintItem | ILIB_FootprintSearchItem, layer: TPCB_LayersOfComponent, x: number, y: number, rotation?: number, primitiveLock?: boolean): Promise<IPCB_PrimitiveComponent | undefined>"
		],
		"placeCbbPcb": [
			"placeCbbPcb(cbbPcb: { libraryUuid: string; cbbUuid: string; uuid: string }, x: number, y: number, props?: { reimportWhenNameRepeated?: boolean }): Promise<boolean>"
		],
		"delete": [
			"delete(primitiveIds: string | IPCB_PrimitiveComponent | Array<string> | Array<IPCB_PrimitiveComponent>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPCB_PrimitiveComponent, property: { layer?: TPCB_LayersOfComponent; x?: number; y?: number; rotation?: number; primitiveLock?: boolean; addIntoBom?: boolean; designator?: string | null; name?: string | null; uniqueId?: string | null; manufacturer?: string | null; manufacturerId?: string | null; supplier?: string | null; supplierId?: string | null; otherProperty?: Record<string, any> }): Promise<IPCB_PrimitiveComponent | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPCB_PrimitiveComponent | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPCB_PrimitiveComponent>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(layer?: TPCB_LayersOfComponent, primitiveLock?: boolean): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: TPCB_LayersOfComponent, primitiveLock?: boolean): Promise<Array<IPCB_PrimitiveComponent>>"
		],
		"getAllPinsByPrimitiveId": [
			"getAllPinsByPrimitiveId(primitiveId: string): Promise<Array<IPCB_PrimitiveComponentPad> | undefined>"
		],
		"placeComponentWithMouse": [
			"placeComponentWithMouse(component: { libraryUuid: string; uuid: string } | ILIB_DeviceItem | ILIB_DeviceSearchItem): Promise<boolean>"
		],
		"placeFootprintWithMouse": [
			"placeFootprintWithMouse(footprint: { libraryUuid: string; uuid: string } | ILIB_FootprintItem | ILIB_FootprintSearchItem, properties?: Record<string, boolean | number | string | undefined>): Promise<boolean>"
		],
		"getAllPropertyNames": [
			"getAllPropertyNames(): Promise<Array<string>>"
		]
	},
	"pcb_PrimitiveDimension": {
		"create": [
			"create(dimensionType: EPCB_PrimitiveDimensionType, coordinateSet: TPCB_PrimitiveDimensionCoordinateSet, layer?: TPCB_LayersOfDimension, unit?: ESYS_Unit.MILLIMETER | ESYS_Unit.CENTIMETER | ESYS_Unit.INCH | ESYS_Unit.MIL, lineWidth?: number, precision?: number, primitiveLock?: boolean): Promise<IPCB_PrimitiveDimension | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPCB_PrimitiveDimension | Array<string> | Array<IPCB_PrimitiveDimension>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPCB_PrimitiveDimension, property: { dimensionType?: EPCB_PrimitiveDimensionType; coordinateSet?: TPCB_PrimitiveDimensionCoordinateSet; layer?: TPCB_LayersOfDimension; unit?: ESYS_Unit.MILLIMETER | ESYS_Unit.CENTIMETER | ESYS_Unit.INCH | ESYS_Unit.MIL; lineWidth?: number; precision?: number; primitiveLock?: boolean }): Promise<IPCB_PrimitiveDimension | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPCB_PrimitiveDimension | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPCB_PrimitiveDimension>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(layer?: TPCB_LayersOfDimension, primitiveLock?: boolean): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: TPCB_LayersOfDimension, primitiveLock?: boolean): Promise<Array<IPCB_PrimitiveDimension>>"
		]
	},
	"pcb_PrimitiveFill": {
		"create": [
			"create(layer: TPCB_LayersOfFill, complexPolygon: IPCB_Polygon, net?: string, fillMode?: EPCB_PrimitiveFillMode, lineWidth?: number, primitiveLock?: boolean): Promise<IPCB_PrimitiveFill | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPCB_PrimitiveFill | Array<string> | Array<IPCB_PrimitiveFill>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPCB_PrimitiveFill, property: { layer?: TPCB_LayersOfFill; complexPolygon?: IPCB_Polygon; net?: string; fillMode?: EPCB_PrimitiveFillMode; lineWidth?: number; primitiveLock?: boolean }): Promise<IPCB_PrimitiveFill | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPCB_PrimitiveFill | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPCB_PrimitiveFill>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(layer?: TPCB_LayersOfFill, net?: string, primitiveLock?: boolean): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: TPCB_LayersOfFill, net?: string, primitiveLock?: boolean): Promise<Array<IPCB_PrimitiveFill>>"
		]
	},
	"pcb_PrimitiveImage": {
		"create": [
			"create(x: number, y: number, complexPolygon: TPCB_PolygonSourceArray | Array<TPCB_PolygonSourceArray> | IPCB_Polygon | IPCB_ComplexPolygon, layer: TPCB_LayersOfImage, width?: number, height?: number, rotation?: number, horizonMirror?: boolean, primitiveLock?: boolean): Promise<IPCB_PrimitiveImage | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPCB_PrimitiveImage | Array<string> | Array<IPCB_PrimitiveImage>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPCB_PrimitiveImage, property: { x?: number; y?: number; layer?: TPCB_LayersOfImage; width?: number; height?: number; rotation?: number; horizonMirror?: boolean; primitiveLock?: boolean }): Promise<IPCB_PrimitiveImage | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPCB_PrimitiveImage | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPCB_PrimitiveImage>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(layer?: TPCB_LayersOfImage, primitiveLock?: boolean): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: TPCB_LayersOfImage, primitiveLock?: boolean): Promise<Array<IPCB_PrimitiveImage>>"
		]
	},
	"pcb_PrimitiveLine": {
		"create": [
			"create(net: string, layer: TPCB_LayersOfLine, startX: number, startY: number, endX: number, endY: number, lineWidth?: number, primitiveLock?: boolean): Promise<IPCB_PrimitiveLine | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPCB_PrimitiveLine | Array<string> | Array<IPCB_PrimitiveLine>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPCB_PrimitiveLine, property: { net?: string; layer?: TPCB_LayersOfLine; startX?: number; startY?: number; endX?: number; endY?: number; lineWidth?: number; primitiveLock?: boolean }): Promise<IPCB_PrimitiveLine | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPCB_PrimitiveLine | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPCB_PrimitiveLine>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(net?: string, layer?: TPCB_LayersOfLine, primitiveLock?: boolean): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(net?: string, layer?: TPCB_LayersOfLine, primitiveLock?: boolean): Promise<Array<IPCB_PrimitiveLine>>"
		]
	},
	"pcb_PrimitiveObject": {
		"create": [
			"create(layer: TPCB_LayersOfObject, topLeftX: number, topLeftY: number, binaryData: string, width: number, height: number, rotation?: number, mirror?: boolean, fileName?: string, primitiveLock?: boolean): Promise<IPCB_PrimitiveObject | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPCB_PrimitiveObject | Array<string> | Array<IPCB_PrimitiveObject>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPCB_PrimitiveObject, property: { layer?: TPCB_LayersOfObject; topLeftX?: number; topLeftY?: number; binaryData?: string; width?: number; height?: number; rotation?: number; mirror?: boolean; fileName?: string; primitiveLock?: boolean }): Promise<IPCB_PrimitiveObject | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPCB_PrimitiveObject | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPCB_PrimitiveObject>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(layer?: TPCB_LayersOfObject, primitiveLock?: boolean): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: TPCB_LayersOfObject, primitiveLock?: boolean): Promise<Array<IPCB_PrimitiveObject>>"
		]
	},
	"pcb_PrimitivePad": {
		"create": [
			"create(layer: TPCB_LayersOfPad, padNumber: string, x: number, y: number, rotation?: number, pad?: TPCB_PrimitivePadShape, net?: string, hole?: TPCB_PrimitivePadHole | null, holeOffsetX?: number, holeOffsetY?: number, holeRotation?: number, metallization?: boolean, padType?: EPCB_PrimitivePadType, specialPad?: TPCB_PrimitiveSpecialPadShape, solderMaskAndPasteMaskExpansion?: IPCB_PrimitiveSolderMaskAndPasteMaskExpansion | null, heatWelding?: IPCB_PrimitivePadHeatWelding | null, primitiveLock?: boolean): Promise<IPCB_PrimitivePad | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPCB_PrimitivePad | Array<string> | Array<IPCB_PrimitivePad>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPCB_PrimitivePad, property: { layer?: TPCB_LayersOfPad; padNumber?: string; x?: number; y?: number; rotation?: number; pad?: TPCB_PrimitivePadShape; net?: string; hole?: TPCB_PrimitivePadHole | null; holeOffsetX?: number; holeOffsetY?: number; holeRotation?: number; metallization?: boolean; specialPad?: TPCB_PrimitiveSpecialPadShape; solderMaskAndPasteMaskExpansion?: IPCB_PrimitiveSolderMaskAndPasteMaskExpansion | null; heatWelding?: IPCB_PrimitivePadHeatWelding | null; primitiveLock?: boolean }): Promise<IPCB_PrimitivePad | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPCB_PrimitivePad | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPCB_PrimitivePad>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(layer?: TPCB_LayersOfPad, net?: string, primitiveLock?: boolean, padType?: EPCB_PrimitivePadType): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: TPCB_LayersOfPad, net?: string, primitiveLock?: boolean, padType?: EPCB_PrimitivePadType): Promise<Array<IPCB_PrimitivePad>>"
		]
	},
	"pcb_PrimitivePolyline": {
		"create": [
			"create(net: string, layer: TPCB_LayersOfLine, polygon: IPCB_Polygon, lineWidth?: number, primitiveLock?: boolean): Promise<IPCB_PrimitivePolyline | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPCB_PrimitivePolyline | Array<string> | Array<IPCB_PrimitivePolyline>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPCB_PrimitivePolyline, property: { net?: string; layer?: TPCB_LayersOfLine; polygon?: IPCB_Polygon; lineWidth?: number; primitiveLock?: boolean }): Promise<IPCB_PrimitivePolyline | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPCB_PrimitivePolyline | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPCB_PrimitivePolyline>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(net?: string, layer?: TPCB_LayersOfLine, primitiveLock?: boolean): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(net?: string, layer?: TPCB_LayersOfLine, primitiveLock?: boolean): Promise<Array<IPCB_PrimitivePolyline>>"
		]
	},
	"pcb_PrimitivePour": {
		"create": [
			"create(net: string, layer: TPCB_LayersOfCopper, complexPolygon: IPCB_Polygon, pourFillMethod?: EPCB_PrimitivePourFillMethod, preserveSilos?: boolean, pourName?: string, pourPriority?: number, lineWidth?: number, primitiveLock?: boolean): Promise<IPCB_PrimitivePour | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPCB_PrimitivePour | Array<string> | Array<IPCB_PrimitivePour>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPCB_PrimitivePour, property: { net?: string; layer?: TPCB_LayersOfCopper; complexPolygon?: IPCB_Polygon; pourFillMethod?: EPCB_PrimitivePourFillMethod; preserveSilos?: boolean; pourName?: string; pourPriority?: number; lineWidth?: number; primitiveLock?: boolean }): Promise<IPCB_PrimitivePour | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPCB_PrimitivePour | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPCB_PrimitivePour>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(net?: string, layer?: TPCB_LayersOfCopper, primitiveLock?: boolean): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(net?: string, layer?: TPCB_LayersOfCopper, primitiveLock?: boolean): Promise<Array<IPCB_PrimitivePour>>"
		],
		"rebuildCopperRegions": [
			"rebuildCopperRegions(primitiveIds?: Array<string>): Promise<Array<IPCB_PrimitivePoured>>"
		],
		"rebuildAllCopperRegions": [
			"rebuildAllCopperRegions(): Promise<Array<IPCB_PrimitivePoured>>"
		],
		"rebuildCopperRegionsByLayer": [
			"rebuildCopperRegionsByLayer(layer: TPCB_LayersOfCopper | Array<TPCB_LayersOfCopper>): Promise<Array<IPCB_PrimitivePoured>>"
		],
		"rebuildPlaneCopperRegions": [
			"rebuildPlaneCopperRegions(layers?: Array<TPCB_LayersOfCopper>): Promise<Array<IPCB_PrimitivePoured>>"
		],
		"rebuildCopperRegionsByIds": [
			"rebuildCopperRegionsByIds(opIds: Array<string>): Promise<Array<IPCB_PrimitivePoured>>"
		]
	},
	"pcb_PrimitivePoured": {
		"create": [
			"create(): undefined"
		],
		"delete": [
			"delete(primitiveIds: string | IPCB_PrimitivePoured | Array<string> | Array<IPCB_PrimitivePoured>): Promise<boolean>"
		],
		"modify": [
			"modify(): undefined"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPCB_PrimitivePoured | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPCB_PrimitivePoured>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(): Promise<Array<IPCB_PrimitivePoured>>"
		]
	},
	"pcb_PrimitiveRegion": {
		"create": [
			"create(layer: TPCB_LayersOfRegion, complexPolygon: IPCB_Polygon, ruleType?: Array<EPCB_PrimitiveRegionRuleType>, regionName?: string, lineWidth?: number, primitiveLock?: boolean): Promise<IPCB_PrimitiveRegion | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPCB_PrimitiveRegion | Array<string> | Array<IPCB_PrimitiveRegion>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPCB_PrimitiveRegion, property: { layer?: TPCB_LayersOfRegion; complexPolygon?: IPCB_Polygon; ruleType?: Array<EPCB_PrimitiveRegionRuleType>; regionName?: string; lineWidth?: number; primitiveLock?: boolean }): Promise<IPCB_PrimitiveRegion | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPCB_PrimitiveRegion | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPCB_PrimitiveRegion>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(layer?: TPCB_LayersOfRegion, ruleType?: Array<EPCB_PrimitiveRegionRuleType>, primitiveLock?: boolean): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: TPCB_LayersOfRegion, ruleType?: Array<EPCB_PrimitiveRegionRuleType>, primitiveLock?: boolean): Promise<Array<IPCB_PrimitiveRegion>>"
		]
	},
	"pcb_PrimitiveString": {
		"create": [
			"create(layer: TPCB_LayersOfImage, x: number, y: number, text: string, fontFamily: string, fontSize: number, lineWidth: number, alignMode: EPCB_PrimitiveStringAlignMode, rotation: number, reverse: boolean, expansion: number, mirror: boolean, primitiveLock: boolean): Promise<IPCB_PrimitiveString | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPCB_PrimitiveString | Array<string> | Array<IPCB_PrimitiveString>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPCB_PrimitiveString, property: { layer?: TPCB_LayersOfImage; x?: number; y?: number; text?: string; fontFamily?: string; fontSize?: number; lineWidth?: number; alignMode?: EPCB_PrimitiveStringAlignMode; rotation?: number; reverse?: boolean; expansion?: number; mirror?: boolean; primitiveLock?: boolean }): Promise<IPCB_PrimitiveString | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPCB_PrimitiveString | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPCB_PrimitiveString>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(layer?: TPCB_LayersOfImage, primitiveLock?: boolean): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: TPCB_LayersOfImage, primitiveLock?: boolean): Promise<Array<IPCB_PrimitiveString>>"
		]
	},
	"pcb_PrimitiveVia": {
		"create": [
			"create(net: string, x: number, y: number, holeDiameter: number, diameter: number, viaType?: EPCB_PrimitiveViaType, designRuleBlindViaName?: string | null, solderMaskExpansion?: IPCB_PrimitiveSolderMaskAndPasteMaskExpansion | null, primitiveLock?: boolean): Promise<IPCB_PrimitiveVia | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPCB_PrimitiveVia | Array<string> | Array<IPCB_PrimitiveVia>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPCB_PrimitiveVia, property: { net?: string; x?: number; y?: number; holeDiameter?: number; diameter?: number; viaType?: EPCB_PrimitiveViaType; designRuleBlindViaName?: string | null; solderMaskExpansion?: IPCB_PrimitiveSolderMaskAndPasteMaskExpansion | null; primitiveLock?: boolean }): Promise<IPCB_PrimitiveVia | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPCB_PrimitiveVia | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPCB_PrimitiveVia>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(net?: string, primitiveLock?: boolean): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(net?: string, primitiveLock?: boolean): Promise<Array<IPCB_PrimitiveVia>>"
		]
	},
	"pcb_RayTracerEngine": {
		"init": [
			"init(): Promise<void>"
		],
		"dispose": [
			"dispose(): Promise<void>"
		],
		"setRenderConfigurations": [
			"setRenderConfigurations(configurations: IPCB_RayTracerRenderConfigurations): Promise<void>"
		],
		"getRenderConfigurations": [
			"getRenderConfigurations(): Promise<IPCB_RayTracerRenderConfigurations>"
		],
		"getLightConfigurations": [
			"getLightConfigurations(lightName: string): Promise<any>"
		],
		"pauseRender": [
			"pauseRender(): Promise<void>"
		],
		"exportImage": [
			"exportImage(): Promise<Blob | null>"
		],
		"exportPackage": [
			"exportPackage(preset: 'geometry' | 'asset' | 'scene'): Promise<Blob>"
		],
		"importPackage": [
			"importPackage(file: Blob): Promise<void>"
		],
		"getSceneElements": [
			"getSceneElements(): Promise<IPCB_RayTracerSceneElement[]>"
		],
		"addSceneElement": [
			"addSceneElement(file: Blob): Promise<IPCB_RayTracerSceneElement>"
		],
		"removeSceneElement": [
			"removeSceneElement(id: string): Promise<void>"
		],
		"setSceneElementTransform": [
			"setSceneElementTransform(id: string, transform: IPCB_RayTracerSceneElementTransform): Promise<void>"
		]
	},
	"pcb_SelectControl": {
		"getAllSelectedPrimitives_PrimitiveId": [
			"getAllSelectedPrimitives_PrimitiveId(): Promise<Array<string>>"
		],
		"getAllSelectedPrimitives": [
			"getAllSelectedPrimitives(): Promise<Array<IPCB_Primitive>>"
		],
		"getSelectedPrimitives": [
			"getSelectedPrimitives(): Promise<Array<object>>"
		],
		"doSelectPrimitives": [
			"doSelectPrimitives(primitiveIds: string | Array<string>): Promise<boolean>"
		],
		"doCrossProbeSelect": [
			"doCrossProbeSelect(components?: Array<string>, pins?: Array<string>, nets?: Array<string>, highlight?: boolean, select?: boolean): Promise<boolean>"
		],
		"doCrossProbeSelectByObject": [
			"doCrossProbeSelectByObject(components?: Array<string>, pins?: Array<string>, nets?: Array<string>): Promise<boolean>"
		],
		"clearSelected": [
			"clearSelected(): Promise<boolean>"
		],
		"getCurrentMousePosition": [
			"getCurrentMousePosition(): Promise<{ x: number; y: number } | undefined>"
		]
	},
	"pnl_Combination": {
		"create": [
			"create(primitiveIds: Array<string>, combinationIds?: Array<string>, parentCombinationId?: string | null): Promise<IPNL_CombinationItem | undefined>"
		],
		"delete": [
			"delete(combinationIds: string | IPNL_CombinationItem | Array<string> | Array<IPNL_CombinationItem>): Promise<boolean>"
		],
		"modify": [
			"modify(combinationId: string | IPNL_CombinationItem, property: IPNL_CombinationModifyProperty): Promise<IPNL_CombinationItem | undefined>"
		],
		"get": [
			"get(combinationId: string): Promise<IPNL_CombinationItem | undefined>"
		],
		"getAll": [
			"getAll(): Promise<Array<IPNL_CombinationItem>>"
		],
		"getTree": [
			"getTree(parentCombinationId?: string | null): Promise<Array<IPNL_CombinationTreeNode>>"
		],
		"getAllPrimitiveIds": [
			"getAllPrimitiveIds(combinationId: string): Promise<Array<string>>"
		],
		"addToGroup": [
			"addToGroup(combinationId: string, primitiveIds: string | Array<string>): Promise<boolean>"
		],
		"removeFromGroup": [
			"removeFromGroup(primitiveIds: string | Array<string>): Promise<boolean>"
		],
		"ungroup": [
			"ungroup(combinationIds: string | IPNL_CombinationItem | Array<string> | Array<IPNL_CombinationItem>): Promise<boolean>"
		],
		"enterGroup": [
			"enterGroup(combinationId: string): Promise<boolean>"
		],
		"exitGroup": [
			"exitGroup(): Promise<boolean>"
		],
		"getCurrentEditingCombinationId": [
			"getCurrentEditingCombinationId(): Promise<string | undefined>"
		],
		"select": [
			"select(combinationIds: string | Array<string>): Promise<boolean>"
		]
	},
	"pnl_Document": {
		"save": [
			"save(): Promise<boolean>"
		],
		"navigateToCoordinates": [
			"navigateToCoordinates(x: number, y: number): Promise<boolean>"
		],
		"navigateToRegion": [
			"navigateToRegion(left: number, right: number, top: number, bottom: number): Promise<boolean>"
		],
		"getPrimitiveAtPoint": [
			"getPrimitiveAtPoint(x: number, y: number): Promise<IPNL_Primitive | undefined>"
		],
		"getPrimitivesInRegion": [
			"getPrimitivesInRegion(left: number, right: number, top: number, bottom: number): Promise<Array<IPNL_Primitive>>"
		],
		"getProductSize": [
			"getProductSize(): Promise<{ width: string; height: string } | undefined>"
		],
		"getDocumentInfo": [
			"getDocumentInfo(): Promise<IPNL_DocumentInfo | undefined>"
		],
		"modifyDocumentInfo": [
			"modifyDocumentInfo(property: Partial<IPNL_DocumentInfo>): Promise<boolean>"
		],
		"mmToPixel": [
			"mmToPixel(mm: number): number"
		],
		"pixelToMm": [
			"pixelToMm(pixel: number): number"
		],
		"undo": [
			"undo(): Promise<boolean>"
		],
		"redo": [
			"redo(): Promise<boolean>"
		],
		"undoDraw": [
			"undoDraw(): Promise<boolean>"
		],
		"getDocumentStatus": [
			"getDocumentStatus(): Promise<IPNL_DocumentStatus | undefined>"
		],
		"getCanvasOrigin": [
			"getCanvasOrigin(): Promise<{ x: number; y: number } | undefined>"
		],
		"setCanvasOrigin": [
			"setCanvasOrigin(x: number, y: number): Promise<boolean>"
		],
		"setOriginByCenter": [
			"setOriginByCenter(): Promise<boolean>"
		],
		"getGridSetting": [
			"getGridSetting(): Promise<IPNL_GridSetting | undefined>"
		],
		"setGridSetting": [
			"setGridSetting(property: Partial<IPNL_GridSetting>): Promise<boolean>"
		],
		"getFilterConfigurations": [
			"getFilterConfigurations(): Promise<Array<IPNL_FilterConfiguration>>"
		],
		"getCurrentFilterConfiguration": [
			"getCurrentFilterConfiguration(): Promise<IPNL_FilterConfiguration | undefined>"
		],
		"applyFilterConfiguration": [
			"applyFilterConfiguration(name: string): Promise<boolean>"
		]
	},
	"pnl_Drc": {
		"check": [
			"check(): Promise<IPNL_DrcCheckResult | undefined>"
		]
	},
	"pnl_EditControl": {
		"align": [
			"align(primitiveIds: Array<string>, alignType: EPNL_AlignType): Promise<boolean>"
		],
		"booleanOperation": [
			"booleanOperation(primitiveIds: Array<string>, operationType: EPNL_BooleanOperationType): Promise<Array<string>>"
		],
		"arrayCopy": [
			"arrayCopy(primitiveIds: Array<string>, row: number, column: number, rowSpacing: number, columnSpacing: number): Promise<boolean>"
		],
		"bringToFront": [
			"bringToFront(primitiveIds: Array<string>): Promise<boolean>"
		],
		"sendToBack": [
			"sendToBack(primitiveIds: Array<string>): Promise<boolean>"
		],
		"raiseOneLevel": [
			"raiseOneLevel(primitiveIds: Array<string>): Promise<boolean>"
		],
		"lowerOneLevel": [
			"lowerOneLevel(primitiveIds: Array<string>): Promise<boolean>"
		],
		"rotate": [
			"rotate(primitiveIds: Array<string>, angle: number): Promise<boolean>"
		],
		"flipHorizontal": [
			"flipHorizontal(primitiveIds: Array<string>): Promise<boolean>"
		],
		"flipVertical": [
			"flipVertical(primitiveIds: Array<string>): Promise<boolean>"
		],
		"lock": [
			"lock(primitiveIds: Array<string>): Promise<boolean>"
		],
		"unlock": [
			"unlock(primitiveIds: Array<string>): Promise<boolean>"
		],
		"hide": [
			"hide(primitiveIds: Array<string>): Promise<boolean>"
		],
		"show": [
			"show(primitiveIds: Array<string>): Promise<boolean>"
		],
		"copy": [
			"copy(primitiveIds: Array<string>): Promise<boolean>"
		],
		"cut": [
			"cut(primitiveIds: Array<string>): Promise<boolean>"
		],
		"paste": [
			"paste(): Promise<boolean>"
		],
		"duplicateTo": [
			"duplicateTo(primitiveIds: Array<string>, offsetX: number, offsetY: number): Promise<Array<string>>"
		],
		"delete": [
			"delete(primitiveIds: Array<string>): Promise<boolean>"
		],
		"joinPath": [
			"joinPath(primitiveIds: Array<string>): Promise<Array<string>>"
		],
		"reversePath": [
			"reversePath(primitiveIds: Array<string>): Promise<boolean>"
		],
		"simplifyPath": [
			"simplifyPath(primitiveIds: Array<string>): Promise<boolean>"
		],
		"convertStrokeToShape": [
			"convertStrokeToShape(primitiveIds: Array<string>): Promise<Array<string>>"
		],
		"convertBaseShapeToPath": [
			"convertBaseShapeToPath(primitiveIds: Array<string>): Promise<Array<string>>"
		],
		"breakShapeApart": [
			"breakShapeApart(primitiveIds: Array<string>): Promise<Array<string>>"
		],
		"combineShapes": [
			"combineShapes(primitiveIds: Array<string>): Promise<Array<string>>"
		],
		"expandShapes": [
			"expandShapes(primitiveIds: Array<string>, option: IPNL_ExpandShapeOption): Promise<Array<string>>"
		],
		"generateImageOutline": [
			"generateImageOutline(primitiveIds: Array<string>): Promise<Array<string>>"
		]
	},
	"pnl_Event": {
		"addEventListener": [
			"addEventListener(id: string, eventType: EPNL_EventType, callFn: (event: IPNL_EventPayload) => void | Promise<void>, onlyOnce?: boolean): boolean"
		],
		"removeEventListener": [
			"removeEventListener(id: string): boolean"
		],
		"isEventListenerAlreadyExist": [
			"isEventListenerAlreadyExist(id: string): boolean"
		],
		"addMouseEventListener": [
			"addMouseEventListener(id: string, eventType: 'all' | EPNL_MouseEventType, callFn: (eventType: EPNL_MouseEventType, payload: IPNL_MouseEventPayload) => void | Promise<void>, onlyOnce?: boolean): boolean"
		],
		"addPrimitiveEventListener": [
			"addPrimitiveEventListener(id: string, eventType: 'all' | EPNL_PrimitiveEventType, callFn: (eventType: EPNL_PrimitiveEventType, payload: IPNL_PrimitiveEventPayload) => void | Promise<void>, onlyOnce?: boolean): boolean"
		]
	},
	"pnl_Import": {
		"initPreview": [
			"initPreview(dataStr: string): Promise<string>"
		],
		"getLayerInfo": [
			"getLayerInfo(): Promise<Array<IPNL_ImportLayerInfo>>"
		],
		"previewForLatestParam": [
			"previewForLatestParam(): Promise<string>"
		],
		"updateParameter": [
			"updateParameter(scale?: number, strokeWidth?: number): Promise<boolean>"
		],
		"import": [
			"import(origin: boolean): Promise<boolean>"
		],
		"close": [
			"close(): Promise<boolean>"
		],
		"updateLayerData": [
			"updateLayerData(options: Array<IPNL_ImportLayerOption>): Promise<string>"
		]
	},
	"pnl_Primitive": {
		"getPrimitiveTypeByPrimitiveId": [
			"getPrimitiveTypeByPrimitiveId(id: string): Promise<EPNL_PrimitiveType | undefined>"
		],
		"getPrimitiveByPrimitiveId": [
			"getPrimitiveByPrimitiveId(id: string): Promise<IPNL_Primitive | undefined>"
		],
		"getPrimitivesBBox": [
			"getPrimitivesBBox(primitiveIds: Array<string | IPNL_Primitive>): Promise<{ minX: number; minY: number; maxX: number; maxY: number } | undefined>"
		],
		"getCommonState": [
			"getCommonState(primitiveId: string | IPNL_Primitive): Promise<IPNL_PrimitiveCommonState | undefined>"
		],
		"modifyCommonState": [
			"modifyCommonState(primitiveIds: string | IPNL_Primitive | Array<string> | Array<IPNL_Primitive>, property: Partial<IPNL_PrimitiveCommonState>): Promise<boolean>"
		]
	},
	"pnl_Layer": {
		"getAllLayers": [
			"getAllLayers(): Promise<Array<IPNL_LayerItem>>"
		],
		"getCurrentLayer": [
			"getCurrentLayer(): Promise<EPNL_LayerId | undefined>"
		],
		"selectLayer": [
			"selectLayer(layer: EPNL_LayerId): Promise<boolean>"
		],
		"setLayerVisible": [
			"setLayerVisible(layer: EPNL_LayerId): Promise<boolean>"
		],
		"setLayerInvisible": [
			"setLayerInvisible(layer: EPNL_LayerId): Promise<boolean>"
		],
		"lockLayer": [
			"lockLayer(layer: EPNL_LayerId): Promise<boolean>"
		],
		"unlockLayer": [
			"unlockLayer(layer: EPNL_LayerId): Promise<boolean>"
		],
		"getLayerScheme": [
			"getLayerScheme(): Promise<IPNL_LayerScheme | undefined>"
		],
		"switchLayerScheme": [
			"switchLayerScheme(scheme: EPNL_LayerFixedScheme | string): Promise<boolean>"
		],
		"resetLayerScheme": [
			"resetLayerScheme(): Promise<boolean>"
		]
	},
	"pnl_ManufactureData": {
		"getSvgString": [
			"getSvgString(svgMargin?: number): Promise<string>"
		],
		"getPreviewSvg": [
			"getPreviewSvg(): Promise<string>"
		],
		"getPdfFile": [
			"getPdfFile(fileName?: string): Promise<File | undefined>"
		]
	},
	"pnl_SelectControl": {
		"getAllSelectedPrimitives_PrimitiveId": [
			"getAllSelectedPrimitives_PrimitiveId(): Promise<Array<string>>"
		],
		"getAllSelectedPrimitives": [
			"getAllSelectedPrimitives(): Promise<Array<IPNL_Primitive>>"
		],
		"doSelectPrimitives": [
			"doSelectPrimitives(primitiveIds: string | Array<string>): Promise<boolean>"
		],
		"clearSelected": [
			"clearSelected(): Promise<boolean>"
		],
		"getCurrentMousePosition": [
			"getCurrentMousePosition(): Promise<{ x: number; y: number } | undefined>"
		],
		"highlight": [
			"highlight(primitiveIds: string | Array<string>): Promise<boolean>"
		],
		"unhighlight": [
			"unhighlight(primitiveIds: string | Array<string>): Promise<boolean>"
		],
		"highlightCombination": [
			"highlightCombination(combinationIds: string | Array<string>): Promise<boolean>"
		],
		"unhighlightCombination": [
			"unhighlightCombination(combinationIds: string | Array<string>): Promise<boolean>"
		],
		"selectAll": [
			"selectAll(): Promise<boolean>"
		],
		"unselect": [
			"unselect(primitiveIds: string | Array<string>): Promise<boolean>"
		],
		"getSelectedCount": [
			"getSelectedCount(): Promise<number>"
		],
		"setSelectionMode": [
			"setSelectionMode(mode: EPNL_SelectionMode): Promise<boolean>"
		],
		"getSelectionMode": [
			"getSelectionMode(): Promise<EPNL_SelectionMode | undefined>"
		],
		"selectOverlap": [
			"selectOverlap(): Promise<boolean>"
		]
	},
	"pnl_PrimitiveRectangle": {
		"create": [
			"create(params: IPNL_RectangleCreateParameters): Promise<IPNL_PrimitiveRectangle | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPNL_PrimitiveRectangle | Array<string> | Array<IPNL_PrimitiveRectangle>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPNL_PrimitiveRectangle, property: { x?: number; y?: number; width?: number; height?: number; rx?: number; ry?: number; layer?: EPNL_LayerId; strokeColor?: string; fillColor?: string; strokeWidth?: number; rotation?: number; primitiveLock?: boolean }): Promise<IPNL_PrimitiveRectangle | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPNL_PrimitiveRectangle | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPNL_PrimitiveRectangle>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: EPNL_LayerId, primitiveLock?: boolean): Promise<Array<IPNL_PrimitiveRectangle>>"
		],
		"buildFromData": [
			"buildFromData(data: IPNL_RectangleData): IPNL_PrimitiveRectangle"
		]
	},
	"pnl_PrimitiveEllipse": {
		"create": [
			"create(params: IPNL_EllipseCreateParameters): Promise<IPNL_PrimitiveEllipse | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPNL_PrimitiveEllipse | Array<string> | Array<IPNL_PrimitiveEllipse>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPNL_PrimitiveEllipse, property: { centerX?: number; centerY?: number; radiusX?: number; radiusY?: number; layer?: EPNL_LayerId; strokeColor?: string; fillColor?: string; strokeWidth?: number; rotation?: number; primitiveLock?: boolean }): Promise<IPNL_PrimitiveEllipse | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPNL_PrimitiveEllipse | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPNL_PrimitiveEllipse>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: EPNL_LayerId, primitiveLock?: boolean): Promise<Array<IPNL_PrimitiveEllipse>>"
		],
		"buildFromData": [
			"buildFromData(data: IPNL_EllipseData): IPNL_PrimitiveEllipse"
		]
	},
	"pnl_PrimitiveArc": {
		"create": [
			"create(startX: number, startY: number, endX: number, endY: number, radiusX: number, radiusY: number, angle: number, large?: EPNL_ArcLarge, sweep?: EPNL_ArcSweep, arcType?: EPNL_ArcType, layer?: EPNL_LayerId, strokeColor?: string, fillColor?: string, strokeWidth?: number, primitiveLock?: boolean): Promise<IPNL_PrimitiveArc | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPNL_PrimitiveArc | Array<string> | Array<IPNL_PrimitiveArc>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPNL_PrimitiveArc, property: { startX?: number; startY?: number; endX?: number; endY?: number; radiusX?: number; radiusY?: number; angle?: number; large?: EPNL_ArcLarge; sweep?: EPNL_ArcSweep; arcType?: EPNL_ArcType; layer?: EPNL_LayerId; strokeColor?: string; fillColor?: string; strokeWidth?: number; primitiveLock?: boolean }): Promise<IPNL_PrimitiveArc | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPNL_PrimitiveArc | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPNL_PrimitiveArc>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: EPNL_LayerId, primitiveLock?: boolean): Promise<Array<IPNL_PrimitiveArc>>"
		]
	},
	"pnl_PrimitivePath": {
		"create": [
			"create(pointsOrPathData: Array<number> | string, close?: boolean, layer?: EPNL_LayerId, strokeColor?: string, fillColor?: string, strokeWidth?: number, rotation?: number, primitiveLock?: boolean): Promise<IPNL_PrimitivePath | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPNL_PrimitivePath | Array<string> | Array<IPNL_PrimitivePath>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPNL_PrimitivePath, property: { points?: Array<number>; pathData?: string; layer?: EPNL_LayerId; strokeColor?: string; fillColor?: string; strokeWidth?: number; rotation?: number; primitiveLock?: boolean }): Promise<IPNL_PrimitivePath | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPNL_PrimitivePath | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPNL_PrimitivePath>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: EPNL_LayerId, primitiveLock?: boolean): Promise<Array<IPNL_PrimitivePath>>"
		]
	},
	"pnl_PrimitiveText": {
		"create": [
			"create(x: number, y: number, content: string, fontSize?: number, fontFamily?: string, hAlign?: EPNL_TextHAlign, vAlign?: EPNL_TextVAlign, bold?: boolean, italic?: boolean, underline?: boolean, textColor?: string, rotation?: number, primitiveLock?: boolean, layer?: EPNL_LayerId): Promise<IPNL_PrimitiveText | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPNL_PrimitiveText | Array<string> | Array<IPNL_PrimitiveText>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPNL_PrimitiveText, property: { x?: number; y?: number; content?: string; fontSize?: number; fontFamily?: string; hAlign?: EPNL_TextHAlign; vAlign?: EPNL_TextVAlign; bold?: boolean; italic?: boolean; underline?: boolean; textColor?: string; rotation?: number; primitiveLock?: boolean; layer?: EPNL_LayerId }): Promise<IPNL_PrimitiveText | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPNL_PrimitiveText | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPNL_PrimitiveText>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: EPNL_LayerId, primitiveLock?: boolean): Promise<Array<IPNL_PrimitiveText>>"
		]
	},
	"pnl_PrimitiveImage": {
		"create": [
			"create(x: number, y: number, width: number, height: number, imageFile: File, rotation?: number, primitiveLock?: boolean, layer?: EPNL_LayerId): Promise<IPNL_PrimitiveImage | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPNL_PrimitiveImage | Array<string> | Array<IPNL_PrimitiveImage>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPNL_PrimitiveImage, property: { x?: number; y?: number; width?: number; height?: number; rotation?: number; primitiveLock?: boolean; layer?: EPNL_LayerId; imageFile?: File }): Promise<IPNL_PrimitiveImage | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPNL_PrimitiveImage | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPNL_PrimitiveImage>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: EPNL_LayerId, primitiveLock?: boolean): Promise<Array<IPNL_PrimitiveImage>>"
		]
	},
	"pnl_PrimitiveDimension": {
		"create": [
			"create(dimensionType: EPNL_PrimitiveDimensionType, coordinateSet: TPNL_PrimitiveDimensionCoordinateSet, primitiveLock?: boolean, layer?: EPNL_LayerId): Promise<IPNL_PrimitiveDimension | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPNL_PrimitiveDimension | Array<string> | Array<IPNL_PrimitiveDimension>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPNL_PrimitiveDimension, property: { dimensionType?: EPNL_PrimitiveDimensionType; coordinateSet?: TPNL_PrimitiveDimensionCoordinateSet; primitiveLock?: boolean; layer?: EPNL_LayerId }): Promise<IPNL_PrimitiveDimension | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPNL_PrimitiveDimension | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPNL_PrimitiveDimension>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: EPNL_LayerId, primitiveLock?: boolean): Promise<Array<IPNL_PrimitiveDimension>>"
		]
	},
	"pnl_PrimitiveAuxiliaryLine": {
		"create": [
			"create(x: number, y: number, orientation?: EPNL_PrimitiveAuxiliaryLineOrientation, strokeColor?: string, strokeStyle?: number, layer?: EPNL_LayerId, primitiveLock?: boolean): Promise<IPNL_PrimitiveAuxiliaryLine | undefined>"
		],
		"createCross": [
			"createCross(x: number, y: number, strokeColor?: string, strokeStyle?: number, layer?: EPNL_LayerId, primitiveLock?: boolean): Promise<Array<IPNL_PrimitiveAuxiliaryLine> | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPNL_PrimitiveAuxiliaryLine | Array<string> | Array<IPNL_PrimitiveAuxiliaryLine>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPNL_PrimitiveAuxiliaryLine, property: { x?: number; y?: number; orientation?: EPNL_PrimitiveAuxiliaryLineOrientation; strokeColor?: string; strokeStyle?: number; layer?: EPNL_LayerId; primitiveLock?: boolean }): Promise<IPNL_PrimitiveAuxiliaryLine | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPNL_PrimitiveAuxiliaryLine | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPNL_PrimitiveAuxiliaryLine>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: EPNL_LayerId, primitiveLock?: boolean): Promise<Array<IPNL_PrimitiveAuxiliaryLine>>"
		]
	},
	"pnl_PrimitiveAuxiliaryPoint": {
		"create": [
			"create(x: number, y: number, fillColor?: string, layer?: EPNL_LayerId, primitiveLock?: boolean): Promise<IPNL_PrimitiveAuxiliaryPoint | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | IPNL_PrimitiveAuxiliaryPoint | Array<string> | Array<IPNL_PrimitiveAuxiliaryPoint>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | IPNL_PrimitiveAuxiliaryPoint, property: { x?: number; y?: number; fillColor?: string; layer?: EPNL_LayerId; primitiveLock?: boolean }): Promise<IPNL_PrimitiveAuxiliaryPoint | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<IPNL_PrimitiveAuxiliaryPoint | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<IPNL_PrimitiveAuxiliaryPoint>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(layer?: EPNL_LayerId, primitiveLock?: boolean): Promise<Array<IPNL_PrimitiveAuxiliaryPoint>>"
		]
	},
	"sch_Document": {
		"importChanges": [
			"importChanges(): Promise<boolean>"
		],
		"save": [
			"save(): Promise<boolean>"
		],
		"navigateToCoordinates": [
			"navigateToCoordinates(x: number, y: number): Promise<boolean>"
		],
		"navigateToRegion": [
			"navigateToRegion(left: number, right: number, top: number, bottom: number): Promise<boolean>"
		],
		"getPrimitiveAtPoint": [
			"getPrimitiveAtPoint(x: number, y: number): Promise<ISCH_Primitive | undefined>"
		],
		"getPrimitivesInRegion": [
			"getPrimitivesInRegion(left: number, right: number, top: number, bottom: number): Promise<Array<ISCH_Primitive>>"
		],
		"getCurrentFilterConfiguration": [
			"getCurrentFilterConfiguration(): Promise<Record<string, boolean> | undefined>"
		],
		"autoRouting": [
			"autoRouting(props?: { uuids?: Array<string>; netlist?: { component: Record<string, { pinInfoMap: Record<string, { name: string; number: string; net: string; props: { 'Pin Number': string } }> }> }; designatorDeviceTypeMap?: Record<string, 'resistor' | 'capacitor' | 'inductive' | 'diode' | 'triode' | 'oscillator' | 'chip' | 'otherDevice'> }): Promise<any>"
		],
		"autoLayout": [
			"autoLayout(props?: { uuids?: Array<string>; netlist?: { component: Record<string, { pinInfoMap: Record<string, { name: string; number: string; net: string; props: { 'Pin Number': string } }> }> }; designatorDeviceTypeMap?: Record<string, 'resistor' | 'capacitor' | 'inductive' | 'diode' | 'triode' | 'oscillator' | 'chip' | 'otherDevice'> }): Promise<any>"
		],
		"getElementsInRegion": [
			"getElementsInRegion(options: ISCH_DocumentGetElementsInRegionOptions): Promise<TSCH_SourceResult<Array<ISCH_DocumentRegionElement>>>"
		],
		"renderRegion": [
			"renderRegion(options: ISCH_DocumentRenderRegionOptions): Promise<TSCH_SourceResult<File>>"
		]
	},
	"sch_Drc": {
		"check": [
			"check(strict: boolean, userInterface: boolean, includeVerboseError: false): Promise<boolean>",
			"check(strict: boolean, userInterface: boolean, includeVerboseError: true): Promise<Array<ISCH_DrcError>>"
		]
	},
	"sch_RightClickMenu": {
		"getMenu": [
			"getMenu(target: ESCH_RightClickMenuTarget): Promise<Array<ISYS_RightClickMenuItem | null>>"
		],
		"insertMenuItem": [
			"insertMenuItem(target: ESCH_RightClickMenuTarget, menuItem: ISYS_RightClickMenuItem, position: ISYS_RightClickMenuItemPosition): Promise<boolean>"
		],
		"updateMenuItem": [
			"updateMenuItem(target: ESCH_RightClickMenuTarget, menuItemId: string, patch: Partial<Omit<ISYS_RightClickMenuItem, 'id'>>): Promise<boolean>"
		],
		"removeMenuItem": [
			"removeMenuItem(target: ESCH_RightClickMenuTarget, menuItemId: string): Promise<boolean>"
		],
		"replaceMenu": [
			"replaceMenu(target: ESCH_RightClickMenuTarget, menuItems: Array<ISYS_RightClickMenuItem | null>): Promise<boolean>"
		],
		"resetMenu": [
			"resetMenu(target: ESCH_RightClickMenuTarget): Promise<boolean>"
		]
	},
	"sch_Event": {
		"addMouseEventListener": [
			"addMouseEventListener(id: string, eventType: 'all' | ESCH_MouseEventType, callFn: (eventType: ESCH_MouseEventType) => void | Promise<void>, onlyOnce?: boolean): void"
		],
		"addPrimitiveEventListener": [
			"addPrimitiveEventListener(id: string, eventType: 'all' | ESCH_PrimitiveEventType, callFn: (eventType: ESCH_PrimitiveEventType, props: { primitiveIds: Array<string> }) => void | Promise<void>, onlyOnce?: boolean): void"
		],
		"addSimulationEnginePullEventListener": [
			"addSimulationEnginePullEventListener(id: string, eventType: 'all', callFn: (eventType: ESCH_DynamicSimulationEnginePullEventType | ESCH_SpiceSimulationEnginePullEventType, props: Record<string, any>) => void | Promise<void>): void"
		],
		"removeEventListener": [
			"removeEventListener(id: string): boolean"
		],
		"isEventListenerAlreadyExist": [
			"isEventListenerAlreadyExist(id: string): boolean"
		]
	},
	"sch_ManufactureData": {
		"getAssemblyVariantsConfigs": [
			"getAssemblyVariantsConfigs(): Promise<Array<{ text: string; value: string }>>"
		],
		"getBomTemplates": [
			"getBomTemplates(): Promise<Array<string>>"
		],
		"uploadBomTemplateFile": [
			"uploadBomTemplateFile(templateFile: File, template?: string): Promise<string | undefined>"
		],
		"getBomTemplateFile": [
			"getBomTemplateFile(template: string): Promise<File | undefined>"
		],
		"deleteBomTemplate": [
			"deleteBomTemplate(template: string): Promise<boolean>"
		],
		"getBomFile": [
			"getBomFile(fileName?: string, fileType?: 'xlsx' | 'csv', template?: string, filterOptions?: Array<{ property: string; includeValue: boolean | string }>, statistics?: Array<string>, property?: Array<string>, columns?: Array<IPCB_BomPropertiesTableColumns>, assemblyVariantsConfig?: { text: string; value: string }): Promise<File | undefined>"
		],
		"getNetlistFile": [
			"getNetlistFile(fileName?: string, netlistType?: ESYS_NetlistType): Promise<File | undefined>"
		],
		"getSimulationNetlistFile": [
			"getSimulationNetlistFile(fileName?: string, netlistType?: ESCH_SimulationNetlistType): Promise<File | undefined>"
		],
		"getPdfFile": [
			"getPdfFile(fileName?: string, typeSpecificParams?: { theme?: 'Default' | 'White on Black' | 'Black on White'; lineWidth?: 'Default' | 'Always 1px' | 'Follow the Zoom Change'; displayAttributesAsMenu?: boolean; size?: 'Original Size' | string | { width: number; height: number; unit: ESYS_Unit.INCH | ESYS_Unit.MILLIMETER } }, object?: 'All Schematic' | 'Current Schematic' | 'Current Schematic Page' | string, objectSpecificParams?: { range?: 'All' | [number, number]; outputMethod?: 'Merged sheet' | 'Separated sheet' }): Promise<File | undefined>"
		],
		"getPngFile": [
			"getPngFile(fileName?: string, resolution?: ISCH_ExportPngResolution): Promise<File | undefined>"
		],
		"getSvgFile": [
			"getSvgFile(fileName?: string): Promise<File | undefined>"
		],
		"getExportDocumentFile": [
			"getExportDocumentFile(fileName?: string, fileType?: ESCH_ExportDocumentFileType, typeSpecificParams?: { theme?: 'Default' | 'White on Black' | 'Black on White'; lineWidth?: 'Default' | 'Always 1px' | 'Follow the Zoom Change'; displayAttributesAsMenu?: boolean; size?: 'Original Size' | string | { width: number; height: number; unit: ESYS_Unit.INCH | ESYS_Unit.MILLIMETER } }, object?: 'All Schematic' | 'Current Schematic' | 'Current Schematic Page' | string, objectSpecificParams?: { range?: 'All' | [number, number]; outputMethod?: 'Merged sheet' | 'Separated sheet' }): Promise<File | undefined>"
		],
		"placeComponentsOrder": [
			"placeComponentsOrder(interactive?: boolean, ignoreWarning?: boolean): Promise<boolean>"
		],
		"placeSmtComponentsOrder": [
			"placeSmtComponentsOrder(interactive?: boolean, ignoreWarning?: boolean): Promise<boolean>"
		]
	},
	"sch_Net": {
		"getCurrentProjectAllNets": [
			"getCurrentProjectAllNets(): Promise<Array<ISCH_ProjectNetInfo>>"
		],
		"getAllNets": [
			"getAllNets(): Promise<Array<ISCH_NetInfo>>"
		],
		"getNet": [
			"getNet(net: string): Promise<ISCH_NetInfo | undefined>"
		],
		"getAllNetsName": [
			"getAllNetsName(): Promise<Array<string>>"
		],
		"buildProjectNetInfo": [
			"buildProjectNetInfo(schId: string, schematic: IRawSchematic, pure: IRawPureSchematic, boardName: string): ISCH_ProjectNetInfo"
		],
		"buildSortedNets": [
			"buildSortedNets(nlNetWires: Array<IRawNet>, sheetMap: Map<string, IRawPureSchematic['sheets'][string]>): Array<ISCH_NetInfo>"
		],
		"buildSortedWires": [
			"buildSortedWires(wires: Array<IRawWire>, sheetMap: Map<string, IRawPureSchematic['sheets'][string]>): Array<ISCH_WireInfo>"
		]
	},
	"sch_Netlist": {
		"getNetlist": [
			"getNetlist(type?: ESYS_NetlistType): Promise<string>"
		],
		"setNetlist": [
			"setNetlist(type: ESYS_NetlistType | undefined, netlist: string): Promise<void>"
		]
	},
	"sch_Primitive": {
		"getPrimitiveTypeByPrimitiveId": [
			"getPrimitiveTypeByPrimitiveId(id: string): Promise<ESCH_PrimitiveType | undefined>"
		],
		"getPrimitiveByPrimitiveId": [
			"getPrimitiveByPrimitiveId(id: string): Promise<ISCH_Primitive | undefined>"
		],
		"getPrimitivesByPrimitiveId": [
			"getPrimitivesByPrimitiveId(ids: Array<string>): Promise<Array<ISCH_Primitive>>"
		],
		"getPrimitivesBBox": [
			"getPrimitivesBBox(primitiveIds: Array<string | ISCH_Primitive>): Promise<{ minX: number; minY: number; maxX: number; maxY: number } | undefined>"
		]
	},
	"sch_PrimitiveArc": {
		"create": [
			"create(startX: number, startY: number, referenceX: number, referenceY: number, endX: number, endY: number, color?: string | null, fillColor?: string | null, lineWidth?: number | null, lineType?: ESCH_PrimitiveLineType | null): Promise<ISCH_PrimitiveArc | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | ISCH_PrimitiveArc | Array<string> | Array<ISCH_PrimitiveArc>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | ISCH_PrimitiveArc, property: { startX?: number; startY?: number; referenceX?: number; referenceY?: number; endX?: number; endY?: number; color?: string | null; fillColor?: string | null; lineWidth?: number | null; lineType?: ESCH_PrimitiveLineType | null }): Promise<ISCH_PrimitiveArc | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<ISCH_PrimitiveArc | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<ISCH_PrimitiveArc>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(): Promise<Array<ISCH_PrimitiveArc>>"
		]
	},
	"sch_PrimitiveAttribute": {
		"create": [
			"create(): undefined"
		],
		"delete": [
			"delete(): boolean"
		],
		"modify": [
			"modify(primitiveId: string | ISCH_PrimitiveAttribute, property: { x?: number | null; y?: number | null; rotation?: number | null; color?: string | null; fontName?: string | null; fontSize?: number | null; bold?: boolean | null; italic?: boolean | null; underLine?: boolean | null; alignMode?: ESCH_PrimitiveTextAlignMode | null; fillColor?: string | null; key?: string; value?: string; keyVisible?: boolean | null; valueVisible?: boolean | null }): Promise<ISCH_PrimitiveAttribute | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<ISCH_PrimitiveAttribute | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<ISCH_PrimitiveAttribute>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(parentPrimitiveId?: string): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(parentPrimitiveId?: string): Promise<Array<ISCH_PrimitiveAttribute>>"
		],
		"createNetLabel": [
			"createNetLabel(x: number, y: number, net: string): Promise<ISCH_PrimitiveAttribute | undefined>"
		]
	},
	"sch_PrimitiveBus": {
		"create": [
			"create(busName: string, line: Array<number> | Array<Array<number>>, color?: string | null, lineWidth?: number | null, lineType?: ESCH_PrimitiveLineType | null): Promise<ISCH_PrimitiveBus | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | ISCH_PrimitiveBus | Array<string> | Array<ISCH_PrimitiveBus>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | ISCH_PrimitiveBus, property: { busName?: string; line?: Array<number> | Array<Array<number>>; color?: string | null; lineWidth?: number | null; lineType?: ESCH_PrimitiveLineType | null }): Promise<ISCH_PrimitiveBus | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<ISCH_PrimitiveBus | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<ISCH_PrimitiveBus>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(): Promise<Array<ISCH_PrimitiveBus>>"
		]
	},
	"sch_PrimitiveCircle": {
		"create": [
			"create(centerX: number, centerY: number, radius: number, color?: string | null, fillColor?: string | null, lineWidth?: number | null, lineType?: ESCH_PrimitiveLineType | null, fillStyle?: ESCH_PrimitiveFillStyle | null): Promise<ISCH_PrimitiveCircle | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | ISCH_PrimitiveCircle | Array<string> | Array<ISCH_PrimitiveCircle>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | ISCH_PrimitiveCircle, property: { centerX?: number; centerY?: number; radius?: number; color?: string | null; fillColor?: string | null; lineWidth?: number | null; lineType?: ESCH_PrimitiveLineType | null; fillStyle?: ESCH_PrimitiveFillStyle | null }): Promise<ISCH_PrimitiveCircle | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<ISCH_PrimitiveCircle | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<ISCH_PrimitiveCircle>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(): Promise<Array<ISCH_PrimitiveCircle>>"
		]
	},
	"sch_PrimitiveComponent": {
		"setNetFlagComponentUuid_Power": [
			"setNetFlagComponentUuid_Power(component: { libraryUuid: string; uuid: string } | ILIB_DeviceItem | ILIB_DeviceSearchItem): Promise<boolean>"
		],
		"setNetFlagComponentUuid_Ground": [
			"setNetFlagComponentUuid_Ground(component: { libraryUuid: string; uuid: string } | ILIB_DeviceItem | ILIB_DeviceSearchItem): Promise<boolean>"
		],
		"setNetFlagComponentUuid_AnalogGround": [
			"setNetFlagComponentUuid_AnalogGround(component: { libraryUuid: string; uuid: string } | ILIB_DeviceItem | ILIB_DeviceSearchItem): Promise<boolean>"
		],
		"setNetFlagComponentUuid_ProtectGround": [
			"setNetFlagComponentUuid_ProtectGround(component: { libraryUuid: string; uuid: string } | ILIB_DeviceItem | ILIB_DeviceSearchItem): Promise<boolean>"
		],
		"setNetPortComponentUuid_IN": [
			"setNetPortComponentUuid_IN(component: { libraryUuid: string; uuid: string } | ILIB_DeviceItem | ILIB_DeviceSearchItem): Promise<boolean>"
		],
		"setNetPortComponentUuid_OUT": [
			"setNetPortComponentUuid_OUT(component: { libraryUuid: string; uuid: string } | ILIB_DeviceItem | ILIB_DeviceSearchItem): Promise<boolean>"
		],
		"setNetPortComponentUuid_BI": [
			"setNetPortComponentUuid_BI(component: { libraryUuid: string; uuid: string } | ILIB_DeviceItem | ILIB_DeviceSearchItem): Promise<boolean>"
		],
		"create": [
			"create(component: { libraryType?: ELIB_LibraryType.DEVICE; libraryUuid: string; uuid: string; /** * 指定使用的符号 * * @remarks * `uuid` 与 `libraryUuid` 成对给出，指向库中确定符号 * * ADD since EDA v5 */ symbol?: { uuid: string; libraryUuid: string }; /** * 指定使用的符号名称（纯文本） * * @remarks * 省略 `symbol` 时按优先库路径匹配同名符号 * * ADD since EDA v5 */ symbolName?: string; } | ILIB_DeviceItem | ILIB_DeviceSearchItem | { libraryType: ELIB_LibraryType.SYMBOL; libraryUuid: string; uuid: string } | ILIB_SymbolItem | ILIB_SymbolSearchItem, x: number, y: number, subPartName?: string, rotation?: number, mirror?: boolean, addIntoBom?: boolean, addIntoPcb?: boolean): Promise<ISCH_PrimitiveComponent | undefined>"
		],
		"createNetFlag": [
			"createNetFlag(identification: 'Power' | 'Ground' | 'AnalogGround' | 'ProtectGround', net: string, x: number, y: number, rotation?: number, mirror?: boolean): Promise<ISCH_PrimitiveComponent | undefined>"
		],
		"createNetPort": [
			"createNetPort(direction: 'IN' | 'OUT' | 'BI', net: string, x: number, y: number, rotation?: number, mirror?: boolean): Promise<ISCH_PrimitiveComponent | undefined>"
		],
		"createShortCircuitFlag": [
			"createShortCircuitFlag(x: number, y: number, rotation?: number, mirror?: boolean): Promise<ISCH_PrimitiveComponent | undefined>"
		],
		"createCbbSymbol": [
			"createCbbSymbol(cbbSymbol: { libraryUuid: string; cbbUuid: string; uuid?: string }, x: number, y: number, rotation?: number, mirror?: boolean): Promise<ISCH_PrimitiveCbbSymbolComponent | undefined>"
		],
		"placeCbbSchematicPage": [
			"placeCbbSchematicPage(cbbSchematicPage: { libraryUuid: string; cbbUuid: string; uuid: string }, x: number, y: number, props?: { reimportWhenNameRepeated?: boolean }): Promise<boolean>"
		],
		"delete": [
			"delete(primitiveIds: string | ISCH_PrimitiveComponent | Array<string> | Array<ISCH_PrimitiveComponent>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | ISCH_PrimitiveComponent, property: { x?: number; y?: number; rotation?: number; mirror?: boolean; addIntoBom?: boolean; addIntoPcb?: boolean; designator?: string | null; name?: string | null; uniqueId?: string | null; manufacturer?: string | null; manufacturerId?: string | null; supplier?: string | null; supplierId?: string | null; subPartName?: string; /** * 切换到同一器件绑定的另一个符号 * * @remarks * 给出 `uuid` + `libraryUuid` 时切换到该库内符号； * 只给 `name`（纯文本）时按优先库路径匹配同名符号。 * 该项为**主符号**时，纯文本会被自动解析为库内 UUID；该项为**备选符号**时保留纯文本。 * * ADD since EDA v5 */ symbol?: { uuid?: string; libraryUuid?: string; name?: string } | null; /** * 切换到同一器件绑定的另一个封装 * * @remarks * 给出 `uuid` + `libraryUuid` 时切换到该库内封装； * 只给 `name`（纯文本）时按优先库路径匹配同名封装。 * * ADD since EDA v5 */ footprint?: { uuid?: string; libraryUuid?: string; name?: string } | null; otherProperty?: Record<string, string | number | boolean>; }): Promise<ISCH_PrimitiveComponent | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<ISCH_PrimitiveComponent | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<ISCH_PrimitiveComponent>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(componentType?: ESCH_PrimitiveComponentType, allSchematicPages?: boolean): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(componentType?: ESCH_PrimitiveComponentType, allSchematicPages?: boolean): Promise<Array<ISCH_PrimitiveComponent>>"
		],
		"getAllPinsByPrimitiveId": [
			"getAllPinsByPrimitiveId(primitiveId: string): Promise<Array<ISCH_PrimitiveComponentPin> | undefined>"
		],
		"placeComponentWithMouse": [
			"placeComponentWithMouse(component: { libraryUuid: string; uuid: string } | ILIB_DeviceItem | ILIB_DeviceSearchItem, subPartName?: string): Promise<boolean>"
		],
		"placeSymbolWithMouse": [
			"placeSymbolWithMouse(symbol: { libraryUuid: string; uuid: string } | ILIB_SymbolItem | ILIB_SymbolSearchItem, subPartName?: string, properties?: Record<string, boolean | number | string | undefined>): Promise<boolean>"
		],
		"getAllPropertyNames": [
			"getAllPropertyNames(): Promise<Array<string>>"
		],
		"getComponentDetail": [
			"getComponentDetail(componentUuid: string, libraryUuid: string): Promise<any>"
		],
		"checkComponentType": [
			"checkComponentType(componentType: ESCH_PrimitiveComponentType, componentUuid: string, libraryUuid: string): Promise<boolean>"
		],
		"initUuid": [
			"initUuid(): Promise<void>"
		]
	},
	"sch_PrimitiveGenericPort": {
		"create": [
			"create(x: number, y: number, value: string, rotation?: number, width?: number | null, height?: number | null, ioType?: ESCH_PrimitiveGenericPortIoType | null, harnessType?: string | null, strokeWidth?: number | null, strokeStyle?: ESCH_PrimitiveGenericPortStrokeStyle | null, strokeColor?: string | null, fillColor?: string | null, fontColor?: string | null, fontFamily?: string | null, fontSize?: number | null, textAlign?: ESCH_PrimitiveGenericPortTextAlign | null): Promise<ISCH_PrimitiveGenericPort | undefined>"
		],
		"normalizeIds": [
			"normalizeIds(primitiveIds: string | ISCH_PrimitiveGenericPort | Array<string | ISCH_PrimitiveGenericPort>): string[]"
		],
		"delete": [
			"delete(primitiveIds: string | ISCH_PrimitiveGenericPort | Array<string> | Array<ISCH_PrimitiveGenericPort>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | ISCH_PrimitiveGenericPort, property: ISCH_PrimitiveGenericPortProps): Promise<ISCH_PrimitiveGenericPort | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<ISCH_PrimitiveGenericPort | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<ISCH_PrimitiveGenericPort>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(): Promise<Array<ISCH_PrimitiveGenericPort>>"
		]
	},
	"sch_PrimitivePin": {
		"create": [
			"create(x: number, y: number, pinNumber: string, pinName?: string, rotation?: number, pinLength?: number, pinColor?: string | null, pinShape?: ESCH_PrimitivePinShape, pinType?: ESCH_PrimitivePinType): Promise<ISCH_PrimitivePin | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | ISCH_PrimitivePin | Array<string> | Array<ISCH_PrimitivePin>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | ISCH_PrimitivePin | ISCH_PrimitiveComponentPin, property: { x?: number; y?: number; pinNumber?: string; pinName?: string; rotation?: number; pinLength?: number; pinColor?: string | null; pinShape?: ESCH_PrimitivePinShape; pinType?: ESCH_PrimitivePinType; noConnected?: boolean; otherProperty?: Record<string, string | number | boolean> }): Promise<ISCH_PrimitivePin | ISCH_PrimitiveComponentPin | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<ISCH_PrimitivePin | ISCH_PrimitiveComponentPin | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<ISCH_PrimitivePin | ISCH_PrimitiveComponentPin>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(): Promise<Array<ISCH_PrimitivePin>>"
		]
	},
	"sch_PrimitivePolygon": {
		"create": [
			"create(line: Array<number>, color?: string | null, fillColor?: string | null, lineWidth?: number | null, lineType?: ESCH_PrimitiveLineType | null): Promise<ISCH_PrimitivePolygon | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | ISCH_PrimitivePolygon | Array<string> | Array<ISCH_PrimitivePolygon>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | ISCH_PrimitivePolygon, property: { line?: Array<number>; color?: string | null; fillColor?: string | null; lineWidth?: number | null; lineType?: ESCH_PrimitiveLineType | null }): Promise<ISCH_PrimitivePolygon | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<ISCH_PrimitivePolygon | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<ISCH_PrimitivePolygon>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(): Promise<Array<ISCH_PrimitivePolygon>>"
		]
	},
	"sch_PrimitiveRectangle": {
		"create": [
			"create(topLeftX: number, topLeftY: number, width: number, height: number, cornerRadius?: number, rotation?: number, color?: string | null, fillColor?: string | null, lineWidth?: number | null, lineType?: ESCH_PrimitiveLineType | null, fillStyle?: ESCH_PrimitiveFillStyle | null, bindSchematicPageUuid?: string | null): Promise<ISCH_PrimitiveRectangle | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | ISCH_PrimitiveRectangle | Array<string> | Array<ISCH_PrimitiveRectangle>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | ISCH_PrimitiveRectangle, property: { topLeftX?: number; topLeftY?: number; width?: number; height?: number; cornerRadius?: number; rotation?: number; color?: string | null; fillColor?: string | null; lineWidth?: number | null; lineType?: ESCH_PrimitiveLineType | null; fillStyle?: ESCH_PrimitiveFillStyle | null; bindSchematicPageUuid?: string | null }): Promise<ISCH_PrimitiveRectangle | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<ISCH_PrimitiveRectangle | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<ISCH_PrimitiveRectangle>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(): Promise<Array<ISCH_PrimitiveRectangle>>"
		]
	},
	"sch_PrimitiveText": {
		"create": [
			"create(x: number, y: number, content: string, rotation?: number, textColor?: string | null, fontName?: string | null, fontSize?: number | null, bold?: boolean, italic?: boolean, underLine?: boolean, alignMode?: ESCH_PrimitiveTextAlignMode): Promise<ISCH_PrimitiveText | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | ISCH_PrimitiveText | Array<string> | Array<ISCH_PrimitiveText>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | ISCH_PrimitiveText, property: { x?: number; y?: number; content?: string; rotation?: number; textColor?: string | null; fontName?: string | null; fontSize?: number | null; bold?: boolean; italic?: boolean; underLine?: boolean; alignMode?: ESCH_PrimitiveTextAlignMode }): Promise<ISCH_PrimitiveText | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<ISCH_PrimitiveText | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<ISCH_PrimitiveText>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(): Promise<Array<ISCH_PrimitiveText>>"
		]
	},
	"sch_PrimitiveWire": {
		"create": [
			"create(line: Array<number> | Array<Array<number>>, net?: string, color?: string | null, lineWidth?: number | null, lineType?: ESCH_PrimitiveLineType | null): Promise<ISCH_PrimitiveWire | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | ISCH_PrimitiveWire | Array<string> | Array<ISCH_PrimitiveWire>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | ISCH_PrimitiveWire, property: { line?: Array<number> | Array<Array<number>>; net?: string; color?: string | null; lineWidth?: number | null; lineType?: ESCH_PrimitiveLineType | null }): Promise<ISCH_PrimitiveWire | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<ISCH_PrimitiveWire | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<ISCH_PrimitiveWire>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(net?: string | Array<string>): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(net?: string | Array<string>): Promise<Array<ISCH_PrimitiveWire>>"
		]
	},
	"sch_SelectControl": {
		"getAllSelectedPrimitives_PrimitiveId": [
			"getAllSelectedPrimitives_PrimitiveId(): Promise<Array<string>>"
		],
		"getAllSelectedPrimitives": [
			"getAllSelectedPrimitives(): Promise<Array<ISCH_Primitive>>"
		],
		"getSelectedPrimitives_PrimitiveId": [
			"getSelectedPrimitives_PrimitiveId(): Promise<Array<string>>"
		],
		"getSelectedPrimitives": [
			"getSelectedPrimitives(): Promise<Array<object>>"
		],
		"doSelectPrimitives": [
			"doSelectPrimitives(primitiveIds: string | Array<string>): Promise<boolean>"
		],
		"doCrossProbeSelect": [
			"doCrossProbeSelect(components?: Array<string>, pins?: Array<string>, nets?: Array<string>, highlight?: boolean, select?: boolean): boolean"
		],
		"clearSelected": [
			"clearSelected(): boolean"
		],
		"getCurrentMousePosition": [
			"getCurrentMousePosition(): Promise<{ x: number; y: number } | undefined>"
		]
	},
	"sch_SimulationEngine": {
		"pushData": [
			"pushData(eventType: ESCH_DynamicSimulationEnginePushEventType | ESCH_SpiceSimulationEnginePushEventType, props: Record<string, any>): void"
		]
	},
	"sch_SourceDocument": {
		"getFunctionGroups": [
			"getFunctionGroups(options: ISCH_SourceIdentity): Promise<TSCH_SourceResult<Array<ISCH_SourceDocumentFunctionGroup>>>"
		],
		"transformFunctionGroup": [
			"transformFunctionGroup(options: ISCH_SourceDocumentTransformFunctionGroupOptions): Promise<TSCH_SourceResult<ISCH_SourceDocumentTransformFunctionGroupResult>>"
		],
		"removeFunctionGroup": [
			"removeFunctionGroup(options: ISCH_SourceDocumentRemoveFunctionGroupOptions): Promise<TSCH_SourceResult<ISCH_SourceDocumentRemoveFunctionGroupResult>>"
		]
	},
	"sch_SourceDrc": {
		"check": [
			"check(options: ISCH_SourceIdentity): Promise<TSCH_SourceResult<ISCH_SourceDrcCheckResult>>"
		]
	},
	"sch_SourceNet": {
		"getConnections": [
			"getConnections(options: ISCH_SourcePrimitiveIdOptions): Promise<TSCH_SourceResult<ISCH_SourceNetConnectionsResult>>"
		]
	},
	"sch_SourceNetlist": {
		"getNetlistInRegion": [
			"getNetlistInRegion(options: ISCH_SourceNetlistGetNetlistInRegionOptions): Promise<TSCH_SourceResult<ISCH_SourceNetlistRegionResult>>"
		]
	},
	"sch_SourcePin": {
		"getGeometry": [
			"getGeometry(options: ISCH_SourcePinGetGeometryOptions): Promise<TSCH_SourceResult<Array<ISCH_SourcePinGeometryItem>>>"
		],
		"setNoConnect": [
			"setNoConnect(options: ISCH_SourcePinNoConnectOptions): Promise<TSCH_SourceResult<ISCH_SourcePinNoConnectResult>>"
		]
	},
	"sch_SourcePrimitiveArc": {
		"add": [
			"add(options: ISCH_SourcePrimitiveArcAddOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveResult>>"
		],
		"remove": [
			"remove(options: ISCH_SourcePrimitiveIdOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveResult>>"
		]
	},
	"sch_SourcePrimitiveAttribute": {
		"addNetLabel": [
			"addNetLabel(options: ISCH_SourcePrimitiveAttributeAddNetLabelOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveAttributeNetLabelResult>>"
		],
		"updateNetLabel": [
			"updateNetLabel(options: ISCH_SourcePrimitiveAttributeUpdateNetLabelOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveAttributeNetLabelResult>>"
		],
		"removeNetLabel": [
			"removeNetLabel(options: ISCH_SourcePrimitiveAttributeUpdateNetLabelOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveAttributeNetLabelResult>>"
		]
	},
	"sch_SourcePrimitiveCircle": {
		"add": [
			"add(options: ISCH_SourcePrimitiveCircleAddOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveResult>>"
		],
		"remove": [
			"remove(options: ISCH_SourcePrimitiveIdOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveResult>>"
		]
	},
	"sch_SourcePrimitiveComponent": {
		"add": [
			"add(options: ISCH_SourcePrimitiveComponentAddOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveComponentAddResult>>"
		],
		"addNetFlag": [
			"addNetFlag(options: ISCH_SourcePrimitiveComponentAddNetFlagOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveResult>>"
		],
		"update": [
			"update(options: ISCH_SourcePrimitiveComponentUpdateOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveComponentAddResult>>"
		],
		"updateAttribute": [
			"updateAttribute(options: ISCH_SourcePrimitiveComponentUpdateAttributeOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveComponentUpdateAttributeResult>>"
		],
		"replace": [
			"replace(options: ISCH_SourcePrimitiveComponentReplaceOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveComponentAddResult>>"
		],
		"remove": [
			"remove(options: ISCH_SourcePrimitiveComponentRemoveOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveComponentRemoveResult>>"
		],
		"removeNetFlag": [
			"removeNetFlag(options: ISCH_SourcePrimitiveIdOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveResult>>"
		],
		"get": [
			"get(options: ISCH_SourcePrimitiveComponentGetOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveComponentDetail>>"
		]
	},
	"sch_SourcePrimitivePolygon": {
		"add": [
			"add(options: ISCH_SourcePrimitivePolygonAddOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveResult>>"
		],
		"remove": [
			"remove(options: ISCH_SourcePrimitiveIdOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveResult>>"
		]
	},
	"sch_SourcePrimitiveRectangle": {
		"add": [
			"add(options: ISCH_SourcePrimitiveRectangleAddOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveResult>>"
		],
		"remove": [
			"remove(options: ISCH_SourcePrimitiveIdOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveResult>>"
		]
	},
	"sch_SourcePrimitiveText": {
		"add": [
			"add(options: ISCH_SourcePrimitiveTextAddOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveResult>>"
		],
		"remove": [
			"remove(options: ISCH_SourcePrimitiveIdOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveResult>>"
		]
	},
	"sch_SourcePrimitiveWire": {
		"add": [
			"add(options: ISCH_SourcePrimitiveWireAddOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveWireAddResult>>"
		],
		"remove": [
			"remove(options: ISCH_SourcePrimitiveIdOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveResult>>"
		],
		"removePinWires": [
			"removePinWires(options: ISCH_SourcePrimitiveWireRemovePinWiresOptions): Promise<TSCH_SourceResult<ISCH_SourcePrimitiveWireRemovePinWiresResult>>"
		]
	},
	"sch_Utils": {
		"splitLines": [
			"splitLines(lines: Array<number | Array<number>>): Array<Array<number | Array<number>>> | undefined"
		]
	},
	"sch_PrimitiveObject": {
		"create": [
			"create(content: File | string, startX: number, startY: number, width?: number, height?: number, rotation?: number, mirror?: boolean, fileName?: string): Promise<ISCH_PrimitiveObject | undefined>"
		],
		"delete": [
			"delete(primitiveIds: string | ISCH_PrimitiveObject | Array<string> | Array<ISCH_PrimitiveObject>): Promise<boolean>"
		],
		"modify": [
			"modify(primitiveId: string | ISCH_PrimitiveObject, property: { content?: File | string; startX?: number; startY?: number; width?: number; height?: number; rotation?: number; mirror?: boolean; fileName?: string }): Promise<ISCH_PrimitiveObject | undefined>"
		],
		"get": [
			"get(primitiveIds: string): Promise<ISCH_PrimitiveObject | undefined>",
			"get(primitiveIds: Array<string>): Promise<Array<ISCH_PrimitiveObject>>"
		],
		"getAllPrimitiveId": [
			"getAllPrimitiveId(): Promise<Array<string>>"
		],
		"getAll": [
			"getAll(): Promise<Array<ISCH_PrimitiveObject>>"
		]
	},
	"sys_ClientUrl": {
		"request": [
			"request(url: string, method?: 'GET' | 'POST' | 'HEAD' | 'PUT' | 'DELETE' | 'PATCH', data?: string | Blob | FormData | URLSearchParams, options?: { headers?: { [header: string]: any }; integrity?: string }, succeedCallFn?: (data: Response) => void | Promise<void>): Promise<Response>"
		]
	},
	"sys_Dialog": {
		"createDesignPortal": [
			"createDesignPortal(): IDesignPortal"
		],
		"showInformationMessage": [
			"showInformationMessage(content: string, title?: string, buttonTitle?: string): void"
		],
		"showConfirmationMessage": [
			"showConfirmationMessage(content: string, title?: string, mainButtonTitle?: string, buttonTitle?: string, callbackFn?: (mainButtonClicked: boolean) => void): void"
		],
		"showInputDialog": [
			"showInputDialog(beforeContent?: string, afterContent?: string, title?: string, type?: 'color' | 'date' | 'datetime-local' | 'email' | 'mouth' | 'number' | 'password' | 'tel' | 'text' | 'time' | 'url' | 'week', value?: string | number, otherProperty?: { max?: number; maxlength?: number; min?: number; minlength?: number; multiple?: boolean; pattern?: RegExp; placeholder?: string; readonly?: boolean; step?: number }, callbackFn?: (value: any) => void): void"
		],
		"showSelectDialog": [
			"showSelectDialog(options: Array<string> | Array<{ value: string; displayContent: string }>, beforeContent?: string, afterContent?: string, title?: string, defaultOption?: string, multiple?: false, callbackFn?: (value: string) => void | Promise<void>): void",
			"showSelectDialog(options: Array<string> | Array<{ value: string; displayContent: string }>, beforeContent?: string, afterContent?: string, title?: string, defaultOption?: Array<string>, multiple?: true, callbackFn?: (value: Array<string>) => void | Promise<void>): void"
		],
		"insertScriptToDialog": [
			"insertScriptToDialog(dialogId: string, scriptFunction: (...args: Array<any>) => void | Promise<void>, ...args: Array<any>): void"
		]
	},
	"sys_Environment": {
		"isWeb": [
			"isWeb(): boolean"
		],
		"isClient": [
			"isClient(): boolean"
		],
		"isEasyEDAProEdition": [
			"isEasyEDAProEdition(): boolean"
		],
		"isJLCEDAProEdition": [
			"isJLCEDAProEdition(): boolean"
		],
		"isProPrivateEdition": [
			"isProPrivateEdition(): boolean"
		],
		"isOnlineMode": [
			"isOnlineMode(): boolean"
		],
		"isHalfOfflineMode": [
			"isHalfOfflineMode(): boolean"
		],
		"isOfflineMode": [
			"isOfflineMode(): boolean"
		],
		"getEditorCurrentVersion": [
			"getEditorCurrentVersion(onlySemantic?: boolean): string"
		],
		"isEditorCurrentVersionGreaterThanOrEqual": [
			"isEditorCurrentVersionGreaterThanOrEqual(version: string): boolean"
		],
		"isEditorCurrentVersionLessThanOrEqual": [
			"isEditorCurrentVersionLessThanOrEqual(version: string): boolean"
		],
		"getEditorCompliedDate": [
			"getEditorCompliedDate(): string"
		],
		"getUserInfo": [
			"getUserInfo(): { username?: string; nickname?: string; avatar?: string; uuid?: string; customerCode?: string }"
		],
		"setKeepProjectHasOnlyOneBoard": [
			"setKeepProjectHasOnlyOneBoard(status?: boolean): Promise<void>"
		]
	},
	"sys_Event": {
		"addProgressBarEventListener": [
			"addProgressBarEventListener(id: string, callFn: (props: ISYS_ProgressBarEventProps) => void | Promise<void>, onlyOnce?: boolean, actions?: ESYS_ProgressBarAction[]): void"
		],
		"removeEventListener": [
			"removeEventListener(id: string): boolean"
		],
		"isEventListenerAlreadyExist": [
			"isEventListenerAlreadyExist(id: string): boolean"
		]
	},
	"sys_ExternalApi": {
		"register": [
			"register(namespace: string, apiName: string, callFn: (...args: any[]) => any | Promise<any>, help?: ISYS_ExternalApiHelp): void"
		],
		"unregister": [
			"unregister(namespace: string, apiName: string): boolean"
		]
	},
	"sys_FileManager": {
		"getProjectFile": [
			"getProjectFile(fileName?: string, password?: string, fileType?: 'epro' | 'epro2'): Promise<File | undefined>"
		],
		"getDocumentFile": [
			"getDocumentFile(fileName?: string, password?: string, fileType?: 'epro' | 'epro2'): Promise<File | undefined>"
		],
		"getSchematicFile": [
			"getSchematicFile(fileName?: string, password?: string, fileType?: 'epro' | 'epro2'): Promise<File | undefined>"
		],
		"getDocumentSource": [
			"getDocumentSource(): Promise<string | undefined>"
		],
		"getDocumentFootprintSources": [
			"getDocumentFootprintSources(): Promise<Array<{ footprintUuid: string; documentSource: string }>>"
		],
		"setDocumentSource": [
			"setDocumentSource(source: string): Promise<boolean>"
		],
		"getProjectFileByProjectUuid": [
			"getProjectFileByProjectUuid(projectUuid: string, fileName?: string, password?: string, fileType?: 'epro' | 'epro2'): Promise<File | undefined>"
		],
		"getDeviceFileByDeviceUuid": [
			"getDeviceFileByDeviceUuid(deviceUuid: string | Array<string>, libraryUuid?: string, fileType?: 'elibz' | 'elibz2'): Promise<File | undefined>"
		],
		"getSymbolFileBySymbolUuid": [
			"getSymbolFileBySymbolUuid(symbolUuid: string | Array<string>, libraryUuid?: string, fileType?: 'elibz' | 'elibz2'): Promise<File | undefined>"
		],
		"getFootprintFileByFootprintUuid": [
			"getFootprintFileByFootprintUuid(footprintUuid: string | Array<string>, libraryUuid?: string, fileType?: 'elibz' | 'elibz2'): Promise<File | undefined>"
		],
		"getCbbFileByCbbUuid": [
			"getCbbFileByCbbUuid(cbbUuid: string, libraryUuid?: string, props?: { fileName?: string; password?: string; fileType?: 'epro' | 'epro2'; templateSchematicUuid?: string; templatePcbUuid?: string }): Promise<File | undefined>"
		],
		"getPanelLibraryFileByPanelLibraryUuid": [
			"getPanelLibraryFileByPanelLibraryUuid(panelLibraryUuid: string | Array<string>, libraryUuid?: string, fileType?: 'elibz' | 'elibz2'): Promise<File | undefined>"
		],
		"importProjectByProjectFile": [
			"importProjectByProjectFile(projectFile: File, fileType?: 'JLCEDA' | 'JLCEDA Pro' | 'EasyEDA' | 'EasyEDA Pro' | 'Allegro' | 'OrCAD' | 'EAGLE' | 'KiCad' | 'PADS' | 'LTspice', props?: { importOption?: ESYS_ImportProjectImportOption; schematicObjectStyle?: ESYS_ImportProjectSchematicObjectStyle; associateFootprint?: boolean; associate3DModel?: boolean; importFootprintNotesLayer?: boolean }, saveTo?: { operation: 'New Project'; newProjectOwnerTeamUuid: IDMT_TeamItem['uuid']; newProjectOwnerFolderUuid?: IDMT_FolderItem['uuid']; newProjectName?: string; newProjectFriendlyName?: string; newProjectDescription?: string; newProjectCollaborationMode?: EDMT_ProjectCollaborationMode } | { operation: 'Existing Project'; existingProjectUuid: IDMT_BriefProjectItem['uuid'] } | { operation: 'Offline Client Local Path'; folderPath: string; fileFormat?: EDMT_ProjectFileFormat }, librariesImportSetting?: { ownerTeamUuid: IDMT_TeamItem['uuid']; deviceClassification?: Array<string>; symbolClassification?: Array<string>; footprintClassification?: Array<string>; createDeviceForSingleSymbol?: boolean; updateExistingLibrariesWithTheSameName?: boolean }): Promise<IDMT_BriefProjectItem | undefined>",
			"importProjectByProjectFile(projectFile: File, fileType?: 'Altium Designer' | 'Protel', props?: { importOption?: ESYS_ImportProjectImportOption; viaSolderMaskExpansion?: ESYS_ImportProjectViaSolderMaskExpansion; boardOutlineSource?: ESYS_ImportProjectBoardOutlineSource; schematicObjectStyle?: ESYS_ImportProjectSchematicObjectStyle; associateFootprint?: boolean; associate3DModel?: boolean; importFootprintNotesLayer?: boolean }, saveTo?: { operation: 'New Project'; newProjectOwnerTeamUuid: IDMT_TeamItem['uuid']; newProjectOwnerFolderUuid?: IDMT_FolderItem['uuid']; newProjectName?: string; newProjectFriendlyName?: string; newProjectDescription?: string; newProjectCollaborationMode?: EDMT_ProjectCollaborationMode } | { operation: 'Existing Project'; existingProjectUuid: IDMT_BriefProjectItem['uuid'] } | { operation: 'Offline Client Local Path'; folderPath: string; fileFormat?: EDMT_ProjectFileFormat }, librariesImportSetting?: { ownerTeamUuid: IDMT_TeamItem['uuid']; deviceClassification?: Array<string>; symbolClassification?: Array<string>; footprintClassification?: Array<string>; createDeviceForSingleSymbol?: boolean; updateExistingLibrariesWithTheSameName?: boolean }): Promise<IDMT_BriefProjectItem | undefined>"
		],
		"extractProjectInfo": [
			"extractProjectInfo(data: File): Promise<any>"
		],
		"extractLibInfo": [
			"extractLibInfo(data: File | Array<File>): Promise<any>"
		],
		"importLibrary": [
			"importLibrary(libraryUuid: string, libraryFile: File): Promise<ILIB_LibraryFileImportResult | undefined>"
		],
		"importLibraryByProjectUuid": [
			"importLibraryByProjectUuid(projectUuid: string, libraryFile: File): Promise<ILIB_LibraryFileImportResult | undefined>"
		]
	},
	"sys_FileSystem": {
		"getExtensionFile": [
			"getExtensionFile(uri: string): Promise<File | undefined>"
		],
		"openReadFileDialog": [
			"openReadFileDialog(filenameExtensions?: string | Array<string>, multiFiles?: true): Promise<Array<File> | undefined>",
			"openReadFileDialog(filenameExtensions?: string | Array<string>, multiFiles?: false): Promise<File | undefined>"
		],
		"openReadFolderDialog": [
			"openReadFolderDialog(): Promise<Array<{ relativePath: string; file: File }>>"
		],
		"openReadFilePathDialog": [
			"openReadFilePathDialog(filenameExtensions?: string | Array<string>, multiFiles?: true): Promise<Array<string>>",
			"openReadFilePathDialog(filenameExtensions?: string | Array<string>, multiFiles?: false): Promise<string | undefined>"
		],
		"openReadFolderPathDialog": [
			"openReadFolderPathDialog(): Promise<string | undefined>"
		],
		"saveFile": [
			"saveFile(fileData: File | Blob, fileName?: string): Promise<void>"
		],
		"readFileFromFileSystem": [
			"readFileFromFileSystem(uri: string): Promise<File | undefined>"
		],
		"saveFileToFileSystem": [
			"saveFileToFileSystem(uri: string, fileData: File | Blob, fileName?: string): Promise<boolean>"
		],
		"listFilesOfFileSystem": [
			"listFilesOfFileSystem(folderPath: string, recursive?: boolean): Promise<Array<ISYS_FileSystemFileList>>"
		],
		"deleteFileInFileSystem": [
			"deleteFileInFileSystem(uri: string, force?: boolean): Promise<boolean>"
		],
		"createDirectoryInFileSystem": [
			"createDirectoryInFileSystem(folderPath: string): Promise<boolean>"
		],
		"existsPathInFileSystem": [
			"existsPathInFileSystem(uri: string): Promise<boolean>"
		],
		"getEdaPath": [
			"getEdaPath(): Promise<string>"
		],
		"getDocumentsPath": [
			"getDocumentsPath(): Promise<string>"
		],
		"getLibrariesPaths": [
			"getLibrariesPaths(): Promise<Array<string>>"
		],
		"getProjectsPaths": [
			"getProjectsPaths(): Promise<Array<string>>"
		],
		"createObjectURL": [
			"createObjectURL(blob: Blob | File): string"
		],
		"revokeObjectURL": [
			"revokeObjectURL(url: string): void"
		]
	},
	"sys_FontManager": {
		"getFontsList": [
			"getFontsList(): Promise<Array<string>>"
		],
		"addFont": [
			"addFont(fontName: string): Promise<boolean>"
		],
		"deleteFont": [
			"deleteFont(fontName: string): Promise<boolean>"
		]
	},
	"sys_FormatConversion": {
		"convertAltiumDesignerLibrariesToEasyEDASingleFile": [
			"convertAltiumDesignerLibrariesToEasyEDASingleFile(file: File | Array<File>): Promise<File | undefined>"
		],
		"convertAltiumDesignerLibrariesToEasyEDAMultiFiles": [
			"convertAltiumDesignerLibrariesToEasyEDAMultiFiles(file: File | Array<File>): Promise<Array<File>>"
		],
		"convertDisaLibrariesToEasyEDASingleFile": [
			"convertDisaLibrariesToEasyEDASingleFile(file: File | Array<File>): Promise<File | undefined>"
		],
		"convertDisaLibrariesToEasyEDAMultiFiles": [
			"convertDisaLibrariesToEasyEDAMultiFiles(file: File | Array<File>): Promise<Array<File>>"
		]
	},
	"sys_HeaderMenu": {
		"insertHeaderMenus": [
			"insertHeaderMenus(headerMenus: ISYS_HeaderMenus): Promise<void>"
		],
		"removeHeaderMenus": [
			"removeHeaderMenus(): void"
		],
		"replaceHeaderMenus": [
			"replaceHeaderMenus(headerMenus: ISYS_HeaderMenus): Promise<void>"
		],
		"removeSystemHeaderMenuItem": [
			"removeSystemHeaderMenuItem(id: Array<string>, props?: { /** 是否移除前面的分隔线 */ removeTheBeforeDivider?: boolean; /** 是否移除后面的分隔线 */ removeTheAfterDivider?: boolean; }): Promise<boolean>"
		],
		"insertSystemHeaderMenuItem": [
			"insertSystemHeaderMenuItem(env: ESYS_HeaderMenuEnvironment, id: Array<string>, props: { /** 菜单项的标题 */ title: string; /** 注册方法名称 */ registerFn?: string; /** 菜单项图标，SVG 数据 */ icon?: string; /** 局部快捷键 */ shortcutKey?: TSYS_ShortcutKeys; /** 子菜单项 */ menuItems?: Array<ISYS_HeaderMenuSub1MenuItem | ISYS_HeaderMenuSub2MenuItem | null>; /** 是否在前面插入分隔线 */ insertDividerBefore?: boolean; /** 是否在后面插入分隔线 */ insertDividerAfter?: boolean; /** 在指定 ID 的菜单项的前面插入当前菜单项 */ insertBefore?: string; /** 在插入时如若指定的菜单项前面存在分隔线，是否跨过该分隔线（即和 insertBefore 指定 ID 的菜单项之间是否可能存在分隔线，这和 insertDividerAfter 并不冲突，因为 insertDividerAfter 在菜单项插入完成后添加） */ crossDividerWhenInsert?: boolean; }): Promise<string | undefined>"
		],
		"insertSystemHeaderMenus": [
			"insertSystemHeaderMenus(headerMenus: ISYS_HeaderMenus): void"
		]
	},
	"sys_Help": {
		"help": [
			"help(namespace?: string, className?: string, methodName?: string): Promise<ISYS_HelpData | Record<string, any> | ISYS_HelpClassSummary | ISYS_HelpMethodDetail>"
		]
	},
	"sys_I18n": {
		"text": [
			"text(tag: string, namespace?: string, language?: string, ...args: Array<any>): string"
		],
		"getCurrentLanguage": [
			"getCurrentLanguage(): Promise<string>"
		],
		"getAllSupportedLanguages": [
			"getAllSupportedLanguages(): Array<string>"
		],
		"isLanguageSupported": [
			"isLanguageSupported(language: string): boolean"
		],
		"importMultilingual": [
			"importMultilingual(language: string, source: TSYS_LanguageKeyValuePairs): boolean"
		],
		"importMultilingualLanguage": [
			"importMultilingualLanguage(namespace: string, language: string, source: TSYS_LanguageKeyValuePairs): boolean"
		],
		"importMultilingualNamespace": [
			"importMultilingualNamespace(namespace: string, source: ISYS_MultilingualLanguagesData): boolean"
		],
		"addLanguageChangedEventListener": [
			"addLanguageChangedEventListener(id: string, callFn: (newLanguage: string, lastLanguage: string) => void | Promise<void>, onlyOnce: boolean): void"
		],
		"removeEventListener": [
			"removeEventListener(id: string): boolean"
		],
		"isEventListenerAlreadyExist": [
			"isEventListenerAlreadyExist(id: string): boolean"
		]
	},
	"sys_IFrame": {
		"openIFrameToPanel": [
			"openIFrameToPanel(id: string, htmlFileName: string, position: ESYS_PanelPosition, tab: ESYS_PanelTab, props?: { /** 是否显示关闭按钮 */ closeButton?: boolean; /** 按钮点击回调 */ buttonCallbackFn?: (button: 'close') => void | Promise<void>; /** 关闭前回调：回调返回 `false` 时阻止按钮触发 */ onBeforeCloseCallFn?: () => boolean | undefined | Promise<boolean | undefined>; /** IFrame 标题 */ title?: string; }): Promise<boolean>"
		],
		"openIFrame": [
			"openIFrame(htmlFileName: string, width?: number, height?: number, id?: string, props?: { /** 是否显示最大化按钮 */ maximizeButton?: boolean; /** 是否显示最小化按钮 */ minimizeButton?: boolean; /** 最小化风格：折叠、收缩 */ minimizeStyle?: 'collapsed' | 'constricted'; /** 按钮点击回调 */ buttonCallbackFn?: (button: 'close' | 'minimize' | 'maximize') => void | Promise<void>; /** 关闭前回调：回调返回 `false` 时阻止按钮触发 */ onBeforeCloseCallFn?: () => boolean | undefined | Promise<boolean | undefined>; /** 是否背景置灰 */ grayscaleMask?: boolean; /** IFrame 标题 */ title?: string; /** * 窗口左上点所处页面视口坐标 X（单位：像素） * * @remarks ADD since EDA v4 */ x?: number; /** * 窗口左上点所处页面视口坐标 Y（单位：像素） * * @remarks ADD since EDA v4 */ y?: number; }): Promise<boolean>"
		],
		"closeIFrame": [
			"closeIFrame(id?: string): Promise<boolean>"
		],
		"hideIFrame": [
			"hideIFrame(id?: string): Promise<boolean>"
		],
		"showIFrame": [
			"showIFrame(id?: string): Promise<boolean>"
		],
		"isIFrameAlreadyExist": [
			"isIFrameAlreadyExist(id: string): Promise<boolean>"
		],
		"modifyIFrame": [
			"modifyIFrame(id: string, props: { /** 窗口标题，省略则不调整 */ title?: string; /** 内联框架的宽度，省略则不调整 */ width?: number; /** 内联框架的高度，省略则不调整 */ height?: number; /** 窗口左上点所处页面视口 SVG 坐标 X（单位：像素），省略则不调整 */ x?: number; /** 窗口左上点所处页面视口 SVG 坐标 Y（单位：像素），省略则不调整 */ y?: number; }): Promise<boolean>"
		]
	},
	"sys_LoadingAndProgressBar": {
		"showProgressBar": [
			"showProgressBar(progress?: number, title?: string): void"
		],
		"destroyProgressBar": [
			"destroyProgressBar(): void"
		],
		"showLoading": [
			"showLoading(): void"
		],
		"destroyLoading": [
			"destroyLoading(): void"
		]
	},
	"sys_Log": {
		"add": [
			"add(message: string, type?: ESYS_LogType): void"
		],
		"clear": [
			"clear(): void"
		],
		"export": [
			"export(types?: ESYS_LogType | Array<ESYS_LogType>): void"
		],
		"sort": [
			"sort(types?: ESYS_LogType | Array<ESYS_LogType>): Promise<Array<ISYS_LogLine>>"
		],
		"find": [
			"find(message: string | Array<string | { text: string; attr?: { id?: string; path?: string; sheet?: string; pcbid?: string; type?: string } }>, types?: ESYS_LogType | Array<ESYS_LogType>): Promise<Array<ISYS_LogLine>>"
		]
	},
	"sys_Math": {
		"containsPoint": [
			"containsPoint(polygon: TSYS_MathPolygonInput, point: ISYS_MathPoint): boolean"
		],
		"distanceToPoint": [
			"distanceToPoint(polygon: TSYS_MathPolygonInput, point: ISYS_MathPoint): number"
		],
		"intersects": [
			"intersects(polygon1: TSYS_MathPolygonInput, polygon2: TSYS_MathPolygonInput): boolean"
		],
		"contains": [
			"contains(polygon1: TSYS_MathPolygonInput, polygon2: TSYS_MathPolygonInput): boolean"
		],
		"getBBox": [
			"getBBox(polygon: TSYS_MathPolygonInput): ISYS_MathBBox"
		],
		"bboxIntersects": [
			"bboxIntersects(bbox1: ISYS_MathBBox, bbox2: ISYS_MathBBox): boolean"
		],
		"calculateArea": [
			"calculateArea(polygon: TSYS_MathPolygonInput): number"
		],
		"calculatePerimeter": [
			"calculatePerimeter(polygon: TSYS_MathPolygonInput): number"
		],
		"getCentroid": [
			"getCentroid(polygon: TSYS_MathPolygonInput): ISYS_MathPoint"
		],
		"translate": [
			"translate(polygon: TSYS_MathPolygonInput, dx: number, dy: number): Array<ISYS_MathPoint>"
		],
		"rotate": [
			"rotate(polygon: TSYS_MathPolygonInput, angle: number, centerX?: number, centerY?: number): Array<ISYS_MathPoint>"
		],
		"scale": [
			"scale(polygon: TSYS_MathPolygonInput, scaleX: number, scaleY?: number, centerX?: number, centerY?: number): Array<ISYS_MathPoint>"
		],
		"union": [
			"union(polygon1: TSYS_MathPolygonInput, polygon2: TSYS_MathPolygonInput): TSYS_MathPolygonGroup"
		],
		"subtract": [
			"subtract(polygon1: TSYS_MathPolygonInput, polygon2: TSYS_MathPolygonInput): TSYS_MathPolygonGroup"
		],
		"intersection": [
			"intersection(polygon1: TSYS_MathPolygonInput, polygon2: TSYS_MathPolygonInput): TSYS_MathPolygonGroup"
		],
		"xor": [
			"xor(polygon1: TSYS_MathPolygonInput, polygon2: TSYS_MathPolygonInput): TSYS_MathPolygonGroup"
		],
		"normalizeToPoints": [
			"normalizeToPoints(input: TSYS_MathPolygonInput): Array<ISYS_MathPoint>"
		],
		"normalizeToD3Polygon": [
			"normalizeToD3Polygon(input: TSYS_MathPolygonInput): Array<[number, number]>"
		],
		"normalizeToMartinez": [
			"normalizeToMartinez(input: TSYS_MathPolygonInput): Array<Array<Array<number>>>"
		]
	},
	"sys_Message": {
		"showToastMessage": [
			"showToastMessage(message: string, messageType?: ESYS_ToastMessageType, timer?: number, bottomPanel?: ESYS_BottomPanelTab, buttonTitle?: string, buttonCallbackFn?: string, id?: string): void"
		],
		"updateToastMessage": [
			"updateToastMessage(id: string, message: string): void"
		],
		"closeToastMessage": [
			"closeToastMessage(id: string): void"
		],
		"showFollowMouseTip": [
			"showFollowMouseTip(tip: string, msTimeout?: number): Promise<void>"
		],
		"removeFollowMouseTip": [
			"removeFollowMouseTip(tip?: string): Promise<void>"
		]
	},
	"sys_MessageBox": {
		"showInformationMessage": [
			"showInformationMessage(content: string, title?: string, buttonTitle?: string): void"
		],
		"showConfirmationMessage": [
			"showConfirmationMessage(content: string, title?: string, mainButtonTitle?: string, buttonTitle?: string, callbackFn?: (mainButtonClicked: boolean) => void): void"
		]
	},
	"sys_MessageBus": {
		"createPrivateMessageBus": [
			"createPrivateMessageBus(): void"
		],
		"removePrivateMessageBus": [
			"removePrivateMessageBus(): void"
		],
		"push": [
			"push(topic: string, message: any): void"
		],
		"pushPublic": [
			"pushPublic(topic: string, message: any): void"
		],
		"pull": [
			"pull(topic: string, callbackFn: (message: any) => void): ISYS_MessageBusTask"
		],
		"pullPublic": [
			"pullPublic(topic: string, callbackFn: (message: any) => void): ISYS_MessageBusTask"
		],
		"pullAsync": [
			"pullAsync(topic: string): Promise<any>"
		],
		"pullAsyncPublic": [
			"pullAsyncPublic(topic: string): Promise<any>"
		],
		"publish": [
			"publish(topic: string, message: any): void"
		],
		"publishPublic": [
			"publishPublic(topic: string, message: any): void"
		],
		"subscribe": [
			"subscribe(topic: string, callbackFn: (message: any) => void): ISYS_MessageBusTask"
		],
		"subscribePublic": [
			"subscribePublic(topic: string, callbackFn: (message: any) => void): ISYS_MessageBusTask"
		],
		"subscribeOnce": [
			"subscribeOnce(topic: string, callbackFn: (message: any) => void): ISYS_MessageBusTask"
		],
		"subscribeOncePublic": [
			"subscribeOncePublic(topic: string, callbackFn: (message: any) => void): ISYS_MessageBusTask"
		],
		"rpcCall": [
			"rpcCall(topic: string, message?: any, timeout?: number): Promise<any>"
		],
		"rpcCallPublic": [
			"rpcCallPublic(topic: string, message?: any, timeout?: number): Promise<any>"
		],
		"rpcService": [
			"rpcService(topic: string, callbackFn: (...args: Array<any>) => any | Promise<any>): void"
		],
		"rpcServicePublic": [
			"rpcServicePublic(topic: string, callbackFn: (...args: Array<any>) => any | Promise<any>): void"
		]
	},
	"sys_PanelControl": {
		"openLeftPanel": [
			"openLeftPanel(tab?: ESYS_LeftPanelTab): void"
		],
		"closeLeftPanel": [
			"closeLeftPanel(): void"
		],
		"toggleLeftPanelLockState": [
			"toggleLeftPanelLockState(state?: boolean): void"
		],
		"isLeftPanelLocked": [
			"isLeftPanelLocked(): Promise<boolean>"
		],
		"openRightPanel": [
			"openRightPanel(tab?: ESYS_RightPanelTab): void"
		],
		"closeRightPanel": [
			"closeRightPanel(): void"
		],
		"toggleRightPanelLockState": [
			"toggleRightPanelLockState(state?: boolean): void"
		],
		"isRightPanelLocked": [
			"isRightPanelLocked(): Promise<boolean>"
		],
		"openBottomPanel": [
			"openBottomPanel(tab?: ESYS_BottomPanelTab): void"
		],
		"closeBottomPanel": [
			"closeBottomPanel(): void"
		],
		"toggleBottomPanelLockState": [
			"toggleBottomPanelLockState(state?: boolean): void"
		],
		"isBottomPanelLocked": [
			"isBottomPanelLocked(): Promise<boolean>"
		]
	},
	"sys_RightClickMenu": {
		"changeMenu": [
			"changeMenu(menuId: string, menuItems: Array<ISYS_RightClickMenuItem | null>): Promise<void>"
		],
		"getMenu": [
			"getMenu(target: ESYS_RightClickMenuTarget): Promise<Array<ISYS_RightClickMenuItem | null>>"
		],
		"insertMenuItem": [
			"insertMenuItem(target: ESYS_RightClickMenuTarget, menuItem: ISYS_RightClickMenuItem, position: ISYS_RightClickMenuItemPosition): Promise<boolean>"
		],
		"updateMenuItem": [
			"updateMenuItem(target: ESYS_RightClickMenuTarget, menuItemId: string, patch: Partial<Omit<ISYS_RightClickMenuItem, 'id'>>): Promise<boolean>"
		],
		"removeMenuItem": [
			"removeMenuItem(target: ESYS_RightClickMenuTarget, menuItemId: string): Promise<boolean>"
		],
		"replaceMenu": [
			"replaceMenu(target: ESYS_RightClickMenuTarget, menuItems: Array<ISYS_RightClickMenuItem | null>): Promise<boolean>"
		],
		"resetMenu": [
			"resetMenu(target: ESYS_RightClickMenuTarget): Promise<boolean>"
		]
	},
	"sys_Setting": {
		"restoreDefault": [
			"restoreDefault(): Promise<boolean>"
		],
		"getJLCColorSilkEnabled": [
			"getJLCColorSilkEnabled(): Promise<boolean>"
		]
	},
	"sys_ShortcutKey": {
		"registerShortcutKey": [
			"registerShortcutKey(shortcutKey: TSYS_ShortcutKeys, title: string, callbackFn: (shortcutKey: TSYS_ShortcutKeys) => void | Promise<void>, documentType?: Array<ESYS_ShortcutKeyEffectiveEditorRange>, scene?: Array<ESYS_ShortcutKeyEffectiveEditorScene>): Promise<boolean>"
		],
		"unregisterShortcutKey": [
			"unregisterShortcutKey(shortcutKey: TSYS_ShortcutKeys): Promise<boolean>"
		],
		"getShortcutKeys": [
			"getShortcutKeys(includeSystem?: boolean): Promise<Array<{ shortcutKey: TSYS_ShortcutKeys; title: string; documentType: Array<ESYS_ShortcutKeyEffectiveEditorRange>; scene: Array<ESYS_ShortcutKeyEffectiveEditorScene> }>>"
		],
		"register": [
			"register(id: string, props: ISYS_ShortcutKeyDataWithCallFn): boolean"
		],
		"unregister": [
			"unregister(id: string): boolean"
		],
		"get": [
			"get(id: string): ISYS_ShortcutKeyDataWithUserDefinedShortcutKey | undefined"
		],
		"getAll": [
			"getAll(): Record<string, ISYS_ShortcutKeyDataWithUserDefinedShortcutKey>"
		]
	},
	"sys_Storage": {
		"getExtensionAllUserConfigs": [
			"getExtensionAllUserConfigs(): Record<string, any>"
		],
		"setExtensionAllUserConfigs": [
			"setExtensionAllUserConfigs(configs: Record<string, any>): Promise<boolean>"
		],
		"clearExtensionAllUserConfigs": [
			"clearExtensionAllUserConfigs(): Promise<boolean>"
		],
		"getExtensionUserConfig": [
			"getExtensionUserConfig(key: string): any | undefined"
		],
		"setExtensionUserConfig": [
			"setExtensionUserConfig(key: string, value: any): Promise<boolean>"
		],
		"deleteExtensionUserConfig": [
			"deleteExtensionUserConfig(key: string): Promise<boolean>"
		]
	},
	"sys_Timer": {
		"setIntervalTimer": [
			"setIntervalTimer(id: string, timeout: number, callFn: (...args: any) => void, ...args: any): boolean"
		],
		"clearIntervalTimer": [
			"clearIntervalTimer(id: string): boolean"
		],
		"setTimeoutTimer": [
			"setTimeoutTimer(id: string, timeout: number, callFn: (...args: any) => void, ...args: any): boolean"
		],
		"clearTimeoutTimer": [
			"clearTimeoutTimer(id: string): boolean"
		]
	},
	"sys_ToastMessage": {
		"showMessage": [
			"showMessage(message: string, messageType?: ESYS_ToastMessageType, timer?: number, bottomPanel?: ESYS_BottomPanelTab, buttonTitle?: string, buttonCallbackFn?: string): void"
		]
	},
	"sys_Tool": {
		"netlistComparison": [
			"netlistComparison(netlist1: string | { projectUuid: string; documentUuid: string } | File, netlist2: string | { projectUuid: string; documentUuid: string } | File): Promise<Array<{ type: 'Net' | 'Component'; object: string; netlist1Name: Array<string>; netlist2Name: Array<string> }>>"
		],
		"schematicComparison": [
			"schematicComparison(schematicUuid1: string, schematicUuid2: string): Promise<ISYS_ComparisonResponse>"
		],
		"pcbComparison": [
			"pcbComparison(pcb1: string | { projectUuid: string; pcbUuid: string } | File, pcb2: string | { projectUuid: string; pcbUuid: string } | File, options?: { /** 值单位名，默认为 `mil` */ valUnit?: ESYS_Unit.MIL | ESYS_Unit.MILLIMETER | ESYS_Unit.INCH | ESYS_Unit.CENTIMETER; /** 误差值（以 valUnit 为单位） */ deviation?: number; /** 对比尺寸（以 valUnit 为单位） */ comparisonSize?: number; }): Promise<ISYS_ComparisonResponse>"
		]
	},
	"sys_Unit": {
		"getFrontendDataUnit": [
			"getFrontendDataUnit(): Promise<ESYS_Unit | undefined>"
		],
		"milToMm": [
			"milToMm(mil: number, numberOfDecimals?: number): number"
		],
		"milToInch": [
			"milToInch(mil: number, numberOfDecimals?: number): number"
		],
		"mmToMil": [
			"mmToMil(mm: number, numberOfDecimals?: number): number"
		],
		"mmToInch": [
			"mmToInch(mm: number, numberOfDecimals?: number): number"
		],
		"inchToMil": [
			"inchToMil(inch: number, numberOfDecimals?: number): number"
		],
		"inchToMm": [
			"inchToMm(inch: number, numberOfDecimals?: number): number"
		]
	},
	"sys_WebSocket": {
		"register": [
			"register(id: string, serviceUri: string, receiveMessageCallFn?: (event: MessageEvent<any>) => void | Promise<void>, connectedCallFn?: () => void | Promise<void>, protocols?: string | Array<string>): void"
		],
		"send": [
			"send(id: string, data: string | Blob | BufferSource, extensionUuid?: string): void"
		],
		"close": [
			"close(id: string, code?: number, reason?: string, extensionUuid?: string): void"
		]
	},
	"sys_Window": {
		"open": [
			"open(url: string, target?: ESYS_WindowOpenTarget): void"
		],
		"addEventListener": [
			"addEventListener(type: ESYS_WindowEventType, listener: (ev: any) => any, options?: { capture?: boolean; once?: boolean; passive?: boolean; signal?: AbortSignal }): ISYS_WindowEventListenerRemovableObject | undefined"
		],
		"removeEventListener": [
			"removeEventListener(removableObject: ISYS_WindowEventListenerRemovableObject): void"
		],
		"removeEventsForExtension": [
			"removeEventsForExtension(extensionUuid: string | undefined, type?: ESYS_WindowEventType): void"
		],
		"openUI": [
			"openUI(uiName: string, args?: Record<string, any>): Promise<void>"
		],
		"getCurrentTheme": [
			"getCurrentTheme(): Promise<ESYS_Theme>"
		],
		"getUrlParam": [
			"getUrlParam(key: string): string | null"
		],
		"getUrlAnchor": [
			"getUrlAnchor(): string"
		],
		"urlPushState": [
			"urlPushState(url: string): void"
		],
		"urlReplaceState": [
			"urlReplaceState(url: string): void"
		],
		"getViewportSize": [
			"getViewportSize(): { width: number; height: number }"
		],
		"hideStartPageSupportFloatBarItems": [
			"hideStartPageSupportFloatBarItems(): Promise<boolean>"
		],
		"hideStartPageQuickStartItems": [
			"hideStartPageQuickStartItems(items: Array<ESYS_StartPageQuickStartItem>): Promise<boolean>"
		]
	}
} as const;
export const API_TYPE_CATALOG = {
	"EDMT_ItemType": [
		"enum EDMT_ItemType { /** 工作区 */ WORKSPACE = 'Workspace', /** 团队 */ TEAM = 'Team', /** 文件夹 */ FOLDER = 'Folder', /** 工程 */ PROJECT = 'Project', /** 复用模块工程 */ CBB_PROJECT = 'CBB Project', /** 板子 */ BOARD = 'Board', /** 原理图 */ SCHEMATIC = 'Schematic', /** 复用模块原理图 */ CBB_SCHEMATIC = 'CBB Schematic', /** 原理图图页 */ SCHEMATIC_PAGE = 'Schematic Page', /** PCB */ PCB = 'PCB', /** 复用模块 PCB */ CBB_PCB = 'CBB PCB', /** 面板 */ PANEL = 'Panel', }"
	],
	"IDMT_SchematicPageItem": [
		"interface IDMT_SchematicPageItem { /** 项目类型 */ readonly itemType: EDMT_ItemType.SCHEMATIC_PAGE; /** 原理图图页 UUID */ uuid: string; /** 原理图图页名称 */ name: string; /** 所属原理图 UUID */ parentSchematicUuid: string; /** 是否显示明细表 */ showTitleBlock: boolean; /** 明细表数据 */ titleBlockData: Record<string, { showTitle: boolean; showValue: boolean; value: any }>; }"
	],
	"ELIB_LibraryType": [
		"enum ELIB_LibraryType { /** 器件 */ DEVICE = '3', /** 符号 */ SYMBOL = '2', /** 封装 */ FOOTPRINT = '4', /** 复用模块 */ CBB = '1', /** 3D 模型 */ MODEL = '5', /** 面板库 */ PANEL_LIBRARY = '29', /** 仿真模型：Ngspice */ SIMULATION_MODEL_NGSPICE = '32', /** 仿真模型：SimulIDE */ SIMULATION_MODEL_SIMULIDE = '33', }"
	],
	"ILIB_ClassificationIndex": [
		"interface ILIB_ClassificationIndex { /** 库 UUID */ libraryUuid: string; /** 库类型 */ libraryType: ELIB_LibraryType; /** 一级分类 UUID */ primaryClassificationUuid: string; /** 二级分类 UUID */ secondaryClassificationUuid?: string; }"
	],
	"ELIB_SymbolType": [
		"enum ELIB_SymbolType { /** 元件符号 */ COMPONENT = 2, /** 网络标识 */ NET_FLAG = 18, /** 网络端口 */ NET_PORT = 19, /** 图纸 */ DRAWING = 20, /** 无电气 */ NON_ELECTRICAL = 21, /** 短接标识 */ SHORT_CIRCUIT_FLAG = 22, /** 跨页连接标识 */ OFF_PAGE_CONNECTOR = 25, /** 差分对标识 */ DIFFERENTIAL_PAIRS_FLAG = 31, /** 复用模块符号 */ CBB_SYMBOL = 17, }"
	],
	"ILIB_SymbolItem": [
		"interface ILIB_SymbolItem { /** 库类型 */ readonly libraryType: ELIB_LibraryType.SYMBOL; /** 符号 UUID */ uuid: string; /** 所属库 UUID */ libraryUuid: string; /** 所属复用模块 UUID，仅复用模块符号存在该属性 */ cbbUuid?: string; /** 符号名称 */ name: string; /** 分类 */ classification?: ILIB_ClassificationIndex | Array<string>; /** 符号类型 */ type: ELIB_SymbolType; /** 描述 */ description?: string; /** 子部件名称数组（多子部件符号会真实填充，如 `['A', 'B']`；单子部件符号为空数组） */ subPartNames: Array<string>; /** 其它属性 */ otherProperty?: Record<string, boolean | number | string | undefined>; }"
	],
	"IDMT_SchematicItem": [
		"interface IDMT_SchematicItem { /** 项目类型 */ readonly itemType: EDMT_ItemType.SCHEMATIC | EDMT_ItemType.CBB_SCHEMATIC; /** 原理图 UUID */ uuid: string; /** 原理图名称 */ name: string; /** 下属原理图图页 */ page: Array<IDMT_SchematicPageItem>; /** 所属工程 UUID */ parentProjectUuid: string; /** 所属板子名称 */ parentBoardName?: string; /** 复用模块原理图关联的模块符号 */ cbbSymbol?: ILIB_SymbolItem; }"
	],
	"IDMT_PcbItem": [
		"interface IDMT_PcbItem { /** 项目类型 */ readonly itemType: EDMT_ItemType.PCB | EDMT_ItemType.CBB_PCB; /** PCB UUID */ uuid: string; /** PCB 名称 */ name: string; /** 所属工程 UUID */ parentProjectUuid: string; /** 所属板子名称 */ parentBoardName?: string; }"
	],
	"IDMT_BoardItem": [
		"interface IDMT_BoardItem { /** 项目类型 */ readonly itemType: EDMT_ItemType.BOARD; /** 板子名称 */ name: string; /** 下属原理图 */ schematic: IDMT_SchematicItem; /** 下属 PCB */ pcb: IDMT_PcbItem; /** 所属工程 UUID */ parentProjectUuid: string; }"
	],
	"EDMT_EditorDocumentType": [
		"enum EDMT_EditorDocumentType { /** 开始页 */ HOME = -1, /** 空白页 */ BLANK = 0, /** 工程 */ PROJECT = 5, /** 原理图图页 */ SCHEMATIC_PAGE = 1, /** PCB */ PCB = 3, /** PCB 2D 预览 */ PCB_2D_PREVIEW = 12, /** PCB 3D 预览 */ PCB_3D_PREVIEW = 15, /** 面板 */ PANEL = 26, /** 面板 3D 预览 */ PANEL_3D_PREVIEW = 27, /** 元件符号 */ SYMBOL_COMPONENT = 2, /** 网络标识符号 */ SYMBOL_NET_FLAG = 18, /** 网络端口符号 */ SYMBOL_NET_PORT = 19, /** 图纸符号 */ SYMBOL_DRAWING = 20, /** 无电气符号 */ SYMBOL_NON_ELECTRICAL = 21, /** 短接标识符号 */ SYMBOL_SHORT_CIRCUIT_FLAG = 22, /** 跨页连接标识符号 */ SYMBOL_OFF_PAGE_CONNECTOR_FLAG = 25, /** 复用模块符号 */ SYMBOL_CBB = 17, /** 封装 */ FOOTPRINT = 4, /** 面板库 */ PANEL_LIBRARY = 29, /** 仿真原理图图页：Ngspice */ SIMULATION_SCHEMATIC_PAGE_NGSPICE = 8, /** 仿真原理图图页：SimulIDE */ SIMULATION_SCHEMATIC_PAGE_SIMULIDE = 9, /** 仿真元件符号：Ngspice */ SIMULATION_SYMBOL_COMPONENT_NGSPICE = 7, /** 仿真元件符号：SimulIDE */ SIMULATION_SYMBOL_COMPONENT_SIMULIDE = 32, }"
	],
	"IDMT_EditorTabItem": [
		"interface IDMT_EditorTabItem { /** 标签页标题 */ title: string; /** 标签页 ID */ tabId: string; /** 文档类型 */ documentType: EDMT_EditorDocumentType; /** 标签页是否可拖动 */ draggable: boolean; /** 标签页是否可关闭 */ isAbleDelete: boolean; /** * 标签页是否不使用 I18n 功能（内部功能） * * @internal */ notUseI18n?: boolean; }"
	],
	"EDMT_EditorSplitScreenDirection": [
		"enum EDMT_EditorSplitScreenDirection { /** 水平 */ HORIZONTAL = 'horizontal', /** 垂直 */ VERTICAL = 'vertical', }"
	],
	"IDMT_EditorSplitScreenItem": [
		"interface IDMT_EditorSplitScreenItem { /** 分屏 ID */ id: string; /** 父级分屏 ID */ fatherId?: string; /** 分屏内标签页 */ tabs?: Array<IDMT_EditorTabItem>; /** 分屏方向 */ direction?: EDMT_EditorSplitScreenDirection; /** 子分屏 */ children?: Array<IDMT_EditorSplitScreenItem>; }"
	],
	"EDMT_IndicatorMarkerType": [
		"enum EDMT_IndicatorMarkerType { /** 点 */ POINT = 'point', /** 圆形 */ CIRCLE = 'circle', /** 线段 */ LINE = 'line', /** 圆弧 */ ARC = 'arc', /** 矩形 */ RECTANGLE = 'rectangle', }"
	],
	"IDMT_IndicatorMarkerShape": [
		"interface IDMT_IndicatorMarkerShape { /** 类型 */ type: EDMT_IndicatorMarkerType; /** * 点：坐标 X * * 圆形：圆心 X */ x?: number; /** * 点：坐标 Y * * 圆形：圆心 Y */ y?: number; /** * 圆形：半径 */ r?: number; /** * 线段 | 圆弧：起始点 X */ startX?: number; /** * 线段 | 圆弧：起始点 Y */ startY?: number; /** * 线段 | 圆弧：终止点 X */ endX?: number; /** * 线段 | 圆弧：终止点 Y */ endY?: number; /** * 矩形：上 Y */ top?: number; /** * 矩形：下 Y */ bottom?: number; /** * 矩形：左 X */ left?: number; /** * 矩形：右 X */ right?: number; /** * 圆弧：角度 */ angle?: number; }"
	],
	"EDMT_ProjectReadyState": [
		"enum EDMT_ProjectReadyState { /** 未加载 */ NOT_LOADED = 'notLoaded', /** 加载中 */ LOADING = 'loading', /** 就绪 */ READY = 'ready', /** 加载失败 */ FAILED = 'failed', }"
	],
	"EDMT_EditorTabEventType": [
		"enum EDMT_EditorTabEventType { /** 切换 */ TOGGLE = 'toggle', /** 关闭 */ CLOSE = 'close', /** 打开 */ OPEN = 'open', }"
	],
	"IDMT_FolderItem": [
		"interface IDMT_FolderItem { /** 项目类型 */ readonly itemType: EDMT_ItemType.FOLDER; /** 文件夹 UUID */ uuid: string; /** 文件夹名称 */ name: string; /** 所属团队 UUID */ teamUuid: string; /** 文件夹描述 */ description?: string; /** 父文件夹 UUID */ parentFolderUuid: string; /** 子文件夹 UUID 列表 */ childrenFoldersUuid?: Array<string>; }"
	],
	"IDMT_PanelItem": [
		"interface IDMT_PanelItem { /** 项目类型 */ readonly itemType: EDMT_ItemType.PANEL; /** 面板 UUID */ uuid: string; /** 面板名称 */ name: string; /** 所属工程 UUID */ parentProjectUuid: string; }"
	],
	"EDMT_ProjectCollaborationMode": [
		"enum EDMT_ProjectCollaborationMode { /** 严格 */ STRICT = 3, /** 自由 */ FREE = 1, }"
	],
	"EDMT_ProjectFileFormat": [
		"enum EDMT_ProjectFileFormat { /** eprj2（单文件数据库格式） */ EPRJ2 = 'eprj2', /** eprj3（文件夹 + 多文件格式） */ EPRJ3 = 'eprj3', }"
	],
	"IDMT_BriefProjectItem": [
		"interface IDMT_BriefProjectItem { /** 项目类型 */ readonly itemType: EDMT_ItemType.PROJECT | EDMT_ItemType.CBB_PROJECT; /** 工程 UUID */ uuid: string; /** 工程友好名称 */ friendlyName: string; /** 所属团队 UUID */ teamUuid: string; /** 所属文件夹 UUID */ folderUuid?: string; }"
	],
	"IDMT_ProjectItem": [
		"interface IDMT_ProjectItem extends IDMT_BriefProjectItem { /** 工程链接名称 */ name: string; /** 描述 */ description?: string; /** 工程内文档数据 */ data: Array<IDMT_BoardItem | IDMT_SchematicItem | IDMT_PcbItem | IDMT_PanelItem>; /** 工程协作模式 */ collaborationMode?: EDMT_ProjectCollaborationMode; }"
	],
	"IDMT_EditorDocumentItem": [
		"interface IDMT_EditorDocumentItem { /** 文档类型 */ documentType: EDMT_EditorDocumentType; /** 文档 UUID */ uuid: string; /** 文档的标签页 ID */ tabId: string; /** 文档所属工程 UUID */ parentProjectUuid?: string; /** 库文档所属库 UUID */ parentLibraryUuid?: string; }"
	],
	"IDMT_SourceBoardAddOptions": [
		"interface IDMT_SourceBoardAddOptions { /** 工程 UUID */ projectId: string; /** 板子名称，省略则由内部按现有规则命名 */ boardName?: string; }"
	],
	"ESCH_SourceErrorCode": [
		"enum ESCH_SourceErrorCode { /** 工程不存在或未载入 */ PROJECT_NOT_FOUND = 'PROJECT_NOT_FOUND', /** 工程内不存在该名称的原理图 */ SCHEMATIC_NOT_FOUND = 'SCHEMATIC_NOT_FOUND', /** 工程内不存在该名称的板子 */ BOARD_NOT_FOUND = 'BOARD_NOT_FOUND', /** 工程内不存在该名称的 PCB */ PCB_NOT_FOUND = 'PCB_NOT_FOUND', /** 该原理图内不存在该名称的图页 */ PAGE_NOT_FOUND = 'PAGE_NOT_FOUND', /** 图元 ID 不存在 */ PRIMITIVE_NOT_FOUND = 'PRIMITIVE_NOT_FOUND', /** 图元 ID 存在但类型不符 */ PRIMITIVE_TYPE_MISMATCH = 'PRIMITIVE_TYPE_MISMATCH', /** 该库内不存在此名称的器件 */ DEVICE_NOT_FOUND = 'DEVICE_NOT_FOUND', /** 该库内此名称命中多条，无法唯一确定 */ DEVICE_AMBIGUOUS = 'DEVICE_AMBIGUOUS', /** 位号在本页内重复 */ DUPLICATE_DESIGNATOR = 'DUPLICATE_DESIGNATOR', /** 位号格式非法 */ DESIGNATOR_INVALID = 'DESIGNATOR_INVALID', /** 属性 key 在该器件上不存在 */ ATTRIBUTE_KEY_NOT_FOUND = 'ATTRIBUTE_KEY_NOT_FOUND', /** 引脚 ID 不存在或不属于该器件 */ PIN_NOT_FOUND = 'PIN_NOT_FOUND', /** 走线几何非法（非正交、首尾不相接） */ WIRE_GEOMETRY_INVALID = 'WIRE_GEOMETRY_INVALID', /** 网络名不存在 */ NET_NOT_FOUND = 'NET_NOT_FOUND', /** 区域非法（`minX >= maxX` 或 `minY >= maxY`，即空区域） */ REGION_INVALID = 'REGION_INVALID', /** 必填参数缺失 */ PARAM_REQUIRED = 'PARAM_REQUIRED', /** 互斥参数同时给出 */ PARAM_CONFLICT = 'PARAM_CONFLICT', /** 参数取值非法（格式正确但取值不在允许范围内，如旋转角度非 90° 的整倍数） */ PARAM_INVALID = 'PARAM_INVALID', /** 替换被内部容差判定否决 */ REPLACE_REJECTED = 'REPLACE_REJECTED', /** 功能分组编号不存在或已失效 */ GROUP_NOT_FOUND = 'GROUP_NOT_FOUND', /** 单网络模式（`wireMultipleNet = false`）下，一次连接会合并多个已命名网络 */ NET_CONFLICT = 'NET_CONFLICT', /** 分量内含 NO_CONNECT 标记，整次网络聚合放弃 */ NO_CONNECT_BLOCKED = 'NO_CONNECT_BLOCKED', /** 内部错误 */ INTERNAL_ERROR = 'INTERNAL_ERROR', /** 接口尚未实现（占位实现） */ NOT_IMPLEMENTED = 'NOT_IMPLEMENTED', }"
	],
	"ISCH_SourceError": [
		"interface ISCH_SourceError { /** 错误码 */ code: ESCH_SourceErrorCode; /** 错误描述 */ message: string; }"
	],
	"TSCH_SourceResult": [
		"type TSCH_SourceResult<T> = { ok: true; value: T } | { ok: false; error: ISCH_SourceError };"
	],
	"IDMT_SourceBoardAddResult": [
		"interface IDMT_SourceBoardAddResult { /** 板子名称 */ boardName: string; /** 关联的原理图名称 */ schematicName: string; /** 关联的 PCB 名称 */ pcbName: string; }"
	],
	"IDMT_SourceBoardGetOptions": [
		"interface IDMT_SourceBoardGetOptions { /** 工程 UUID */ projectId: string; /** 板子名称 */ boardName: string; }"
	],
	"IDMT_SourceBoardGetAllOptions": [
		"interface IDMT_SourceBoardGetAllOptions { /** 工程 UUID */ projectId: string; }"
	],
	"IDMT_SourceBoardRemoveOptions": [
		"interface IDMT_SourceBoardRemoveOptions { /** 工程 UUID */ projectId: string; /** 板子名称 */ boardName: string; }"
	],
	"IDMT_SourceBoardRemoveResult": [
		"interface IDMT_SourceBoardRemoveResult { /** 板子名称 */ boardName: string; }"
	],
	"IDMT_SourcePcbAddOptions": [
		"interface IDMT_SourcePcbAddOptions { /** 工程 UUID */ projectId: string; /** PCB 名称，省略则由内部按现有规则命名 */ pcbName?: string; /** PCB 所属板子名称，省略则为游离 PCB */ boardName?: string; }"
	],
	"IDMT_SourcePcbAddResult": [
		"interface IDMT_SourcePcbAddResult { /** PCB 名称 */ pcbName: string; }"
	],
	"IDMT_SourcePcbUpdateOptions": [
		"interface IDMT_SourcePcbUpdateOptions { /** 工程 UUID */ projectId: string; /** 目标 PCB 名称 */ pcbName: string; /** 修改后的 PCB 名称 */ newPcbName?: string; }"
	],
	"IDMT_SourcePcbUpdateResult": [
		"interface IDMT_SourcePcbUpdateResult { /** 修改后的 PCB 名称 */ pcbName: string; }"
	],
	"IDMT_SourcePcbRemoveOptions": [
		"interface IDMT_SourcePcbRemoveOptions { /** 工程 UUID */ projectId: string; /** 目标 PCB 名称 */ pcbName: string; }"
	],
	"IDMT_SourcePcbRemoveResult": [
		"interface IDMT_SourcePcbRemoveResult { /** PCB 名称 */ pcbName: string; }"
	],
	"IDMT_SourceProjectVirtualOpenOptions": [
		"interface IDMT_SourceProjectVirtualOpenOptions { /** 工程 UUID，与 `cPath` 二选一；在线模式下使用，客户端半离线 / 全离线模式下无 UUID 可省略 */ projectId?: string; /** 本地工程路径，与 `projectId` 二选一；客户端半离线 / 全离线模式下使用 */ cPath?: string; }"
	],
	"TDMT_SourceProjectDocumentTree": [
		"type TDMT_SourceProjectDocumentTree = Array<IDMT_BoardItem | IDMT_SchematicItem | IDMT_PcbItem | IDMT_PanelItem>;"
	],
	"IDMT_SourceProjectVirtualOpenResult": [
		"interface IDMT_SourceProjectVirtualOpenResult { /** 工程 UUID（客户端半离线 / 全离线模式下的本地工程由此获得注册的 UUID） */ projectId: string; /** 工程文档树 */ documentTree: TDMT_SourceProjectDocumentTree; }"
	],
	"IDMT_SourceProjectCloseVirtualOptions": [
		"interface IDMT_SourceProjectCloseVirtualOptions { /** 工程 UUID，取 {@link DMT_SourceProject.virtualOpenProject | virtualOpenProject} 返回值中的 `projectId`（半离线 / 全离线模式下为内部注册的临时 UUID） */ projectId: string; }"
	],
	"IDMT_SourceProjectCloseVirtualResult": [
		"interface IDMT_SourceProjectCloseVirtualResult { /** 工程 UUID */ projectId: string; }"
	],
	"IDMT_SourceProjectVirtualOpenedItem": [
		"interface IDMT_SourceProjectVirtualOpenedItem { /** 工程 UUID */ projectId: string; /** 工程链接名称 */ name?: string; /** 工程友好名称 */ friendlyName?: string; }"
	],
	"IDMT_SourceSchematicGrid": [
		"interface IDMT_SourceSchematicGrid { /** X 方向格栅间距 */ x: number; /** Y 方向格栅间距 */ y: number; }"
	],
	"IDMT_SourceSchematicUpdatePageOptions": [
		"interface IDMT_SourceSchematicUpdatePageOptions { /** 工程 UUID */ projectId: string; /** 目标原理图名称 */ schematicName: string; /** 目标图页名称 */ pageName: string; /** 修改后的图页名称，即 `Page.name` */ newPageName?: string; /** 修改后的原理图名称，即 `Schematic.name` */ newSchematicName?: string; /** 格栅属性 */ grid?: IDMT_SourceSchematicGrid; }"
	],
	"IDMT_SourceSchematicUpdatePageResult": [
		"interface IDMT_SourceSchematicUpdatePageResult { /** 修改后的原理图名称 */ schematicName: string; /** 修改后的图页名称 */ pageName: string; }"
	],
	"IDMT_SourceSchematicAddSchematicOptions": [
		"interface IDMT_SourceSchematicAddSchematicOptions { /** 工程 UUID */ projectId: string; /** 原理图名称，省略则由内部按现有规则命名 */ schematicName?: string; /** 原理图所属板子名称，省略则归入默认板子 */ boardName?: string; }"
	],
	"IDMT_SourceSchematicAddSchematicResult": [
		"interface IDMT_SourceSchematicAddSchematicResult { /** 原理图名称 */ schematicName: string; }"
	],
	"IDMT_SourceSchematicAddPageOptions": [
		"interface IDMT_SourceSchematicAddPageOptions { /** 工程 UUID */ projectId: string; /** 目标原理图名称 */ schematicName: string; /** 图页名称，省略则由内部按现有规则命名 */ pageName?: string; }"
	],
	"IDMT_SourceSchematicAddPageResult": [
		"interface IDMT_SourceSchematicAddPageResult { /** 原理图名称 */ schematicName: string; /** 图页名称 */ pageName: string; }"
	],
	"IDMT_SourceSchematicRemoveSchematicOptions": [
		"interface IDMT_SourceSchematicRemoveSchematicOptions { /** 工程 UUID */ projectId: string; /** 目标原理图名称 */ schematicName: string; }"
	],
	"IDMT_SourceSchematicRemoveSchematicResult": [
		"interface IDMT_SourceSchematicRemoveSchematicResult { /** 原理图名称 */ schematicName: string; /** 连带删除的图页数量 */ removedPageCount: number; }"
	],
	"IDMT_SourceSchematicRemovePageOptions": [
		"interface IDMT_SourceSchematicRemovePageOptions { /** 工程 UUID */ projectId: string; /** 目标原理图名称 */ schematicName: string; /** 目标图页名称 */ pageName: string; }"
	],
	"IDMT_SourceSchematicRemovePageResult": [
		"interface IDMT_SourceSchematicRemovePageResult { /** 原理图名称 */ schematicName: string; /** 图页名称 */ pageName: string; }"
	],
	"IDMT_TeamItem": [
		"interface IDMT_TeamItem { /** 项目类型 */ readonly itemType: EDMT_ItemType.TEAM; /** 团队名称 */ name: string; /** 团队 UUID */ uuid: string; /** 当前用户在团队内的身份（权限组）ID */ identity: number; }"
	],
	"IDMT_WorkspaceItem": [
		"interface IDMT_WorkspaceItem { /** 项目类型 */ readonly itemType: EDMT_ItemType.WORKSPACE; /** 工作区名称 */ name: string; /** 工作区 UUID */ uuid: string; }"
	],
	"ESYS_Unit": [
		"enum ESYS_Unit { /** 毫米 */ MILLIMETER = 'mm', /** 厘米 */ CENTIMETER = 'cm', /** 分米 */ DECIMETER = 'dm', /** 米 */ METER = 'm', /** 英寸 */ INCH = 'inch', /** 英尺 */ IN = 'in', /** 密尔 */ MIL = 'mil', }"
	],
	"ILIB_3DModelItem": [
		"interface ILIB_3DModelItem { /** 库类型 */ readonly libraryType: ELIB_LibraryType.MODEL; /** 3D 模型 UUID */ uuid: string; /** 所属库 UUID */ libraryUuid: string; /** 3D 模型名称 */ name: string; /** 分类 */ classification?: ILIB_ClassificationIndex | Array<string>; /** 描述 */ description?: string; }"
	],
	"ILIB_3DModelSearchItem": [
		"interface ILIB_3DModelSearchItem { /** 3D 模型 UUID */ uuid: string; /** 所属库 UUID */ libraryUuid: string; /** 分类 */ classification?: ILIB_ClassificationIndex | Array<string>; /** 排序 */ ordinal: number; /** 3D 模型名称 */ name: string; /** 描述 */ description?: string; /** 更新时间戳 */ updateTimestamp: number; /** 归属 */ ascription: string; /** 前次修改者 */ lastModifiedBy: string; }"
	],
	"ILIB_CbbItem": [
		"interface ILIB_CbbItem { /** 库类型 */ readonly libraryType: ELIB_LibraryType.CBB; /** 复用模块 UUID */ uuid: string; /** 所属库 UUID */ libraryUuid: string; /** 复用模块名称 */ name: string; /** 分类 */ classification?: ILIB_ClassificationIndex | Array<string>; /** 描述 */ description?: string; /** 下属板子 */ boards: Array<IDMT_BoardItem>; }"
	],
	"ILIB_CbbSearchItem": [
		"interface ILIB_CbbSearchItem { /** 复用模块 UUID */ uuid: string; /** 所属库 UUID */ libraryUuid: string; /** 分类 */ classification?: ILIB_ClassificationIndex | Array<string>; /** 排序 */ ordinal: number; /** 复用模块名称 */ name: string; /** 描述 */ description?: string; /** 更新时间戳 */ updateTimestamp: number; /** 归属 */ ascription: string; /** 前次修改者 */ lastModifiedBy: string; }"
	],
	"ILIB_ClassificationNode": [
		"interface ILIB_ClassificationNode { /** 分类名称 */ name: string; /** 子分类节点数组 */ children?: Array<ILIB_ClassificationNode>; }"
	],
	"ILIB_DeviceSymbolAssociationItem": [
		"interface ILIB_DeviceSymbolAssociationItem { /** * 符号 UUID * * @remarks * 省略表示该项为**纯文本绑定**，此时必须给出 * {@link ILIB_DeviceSymbolAssociationItem.name | name} * * ADD since EDA v5 */ uuid?: string; /** * 符号所属库 UUID * * @remarks * 与 `uuid` 成对出现 * * ADD since EDA v5 */ libraryUuid?: string; /** * 符号名称 * * @remarks * 库内绑定时可省略（由 `uuid` 确定）；纯文本绑定时必填，用于按优先库路径匹配同名符号 * * ADD since EDA v5 */ name?: string; /** * 符号类型 * * @remarks * ADD since EDA v5 */ type?: ELIB_SymbolType; /** * 是否为主符号 * * @remarks * 一个器件至多一个主符号；多项同时为 `true` 时以数组首个为准 * * ADD since EDA v5 */ isPrimary?: boolean; }"
	],
	"ILIB_DeviceFootprintAssociationItem": [
		"interface ILIB_DeviceFootprintAssociationItem { /** * 封装 UUID * * @remarks * 省略表示该项为**纯文本绑定**，此时必须给出 * {@link ILIB_DeviceFootprintAssociationItem.name | name} * * ADD since EDA v5 */ uuid?: string; /** * 封装所属库 UUID * * @remarks * 与 `uuid` 成对出现 * * ADD since EDA v5 */ libraryUuid?: string; /** * 封装名称 * * @remarks * 库内绑定时可省略（由 `uuid` 确定）；纯文本绑定时必填，用于按优先库路径匹配同名封装 * * ADD since EDA v5 */ name?: string; /** * 是否为主封装 * * @remarks * 一个器件至多一个主封装；多项同时为 `true` 时以数组首个为准 * * ADD since EDA v5 */ isPrimary?: boolean; }"
	],
	"ILIB_DeviceExtendPropertyItem": [
		"interface ILIB_DeviceExtendPropertyItem { /** 名称 */ name?: string; /** 位号 */ designator?: string; /** 加入 BOM */ addIntoBom?: boolean; /** 转到 PCB */ addIntoPcb?: boolean; /** 网络 */ net?: string; /** 制造商 */ manufacturer?: string; /** 制造商编号 */ manufacturerId?: string; /** 供应商 */ supplier?: string; /** 供应商编号 */ supplierId?: string; /** 其它属性 */ otherProperty?: Record<string, boolean | number | string | undefined>; }"
	],
	"ILIB_DeviceAssociationItem": [
		"interface ILIB_DeviceAssociationItem { /** * 符号类型 * * @deprecated since EDA v5 请使用 {@link ILIB_DeviceAssociationItem.symbols | symbols} 替代 */ symbolType: ELIB_SymbolType; /** * 符号 UUID * * @deprecated since EDA v5 请使用 {@link ILIB_DeviceAssociationItem.symbols | symbols} 替代 */ symbolUuid: string; /** * 主符号 * * @deprecated since EDA v5 请使用 {@link ILIB_DeviceAssociationItem.symbols | symbols} 替代 */ symbol: { type: ELIB_SymbolType; uuid: string; libraryUuid: string }; /** * 封装 UUID * * @deprecated since EDA v5 请使用 {@link ILIB_DeviceAssociationItem.footprints | footprints} 替代 */ footprintUuid: string; /** * 主封装 * * @deprecated since EDA v5 请使用 {@link ILIB_DeviceAssociationItem.footprints | footprints} 替代 */ footprint?: { uuid: string; libraryUuid: string }; /** * 绑定的全部符号 * * @remarks * 至少一项，含主符号与备选符号；备选符号可为**纯文本**（只给 `name`）， * 纯文本在原理图画布内切换时保留纯文本、不会被自动解析为 UUID。 * 主符号为其中 {@link ILIB_DeviceSymbolAssociationItem.isPrimary | isPrimary} 为 `true` 的项 * * ADD since EDA v5 */ symbols?: Array<ILIB_DeviceSymbolAssociationItem>; /** * 绑定的全部封装 * * @remarks * 可为空（器件不绑定封装）；含主封装与备选封装，备选封装可为**纯文本**。 * 主封装为其中 {@link ILIB_DeviceFootprintAssociationItem.isPrimary | isPrimary} 为 `true` 的项 * * ADD since EDA v5 */ footprints?: Array<ILIB_DeviceFootprintAssociationItem>; images?: Array<string>; }"
	],
	"ILIB_DeviceItem": [
		"interface ILIB_DeviceItem { /** 库类型 */ readonly libraryType: ELIB_LibraryType.DEVICE; /** 器件 UUID */ uuid: string; /** 所属库 UUID */ libraryUuid: string; /** 器件名称 */ name: string; /** 器件分类 */ classification?: ILIB_ClassificationIndex | Array<string>; /** 关联 */ association: ILIB_DeviceAssociationItem; /** 描述 */ description?: string; /** 扩展属性 */ property: ILIB_DeviceExtendPropertyItem; /** 子部件名称数组（多子部件器件会真实填充，如 `['A', 'B']`；单子部件器件为空数组） */ subPartNames: Array<string>; }"
	],
	"ILIB_DeviceSearchItem": [
		"interface ILIB_DeviceSearchItem { /** 器件 UUID */ uuid: string; /** 所属库 UUID */ libraryUuid: string; /** 器件分类 */ classification?: ILIB_ClassificationIndex | Array<string>; /** 排序 */ ordinal: number; /** 器件名称 */ name: string; /** * 关联符号名称 * * @deprecated 请使用 {@link ILIB_DeviceSearchItem.symbol | symbol} 替代 */ symbolName: string; /** * 关联符号 UUID * * @deprecated 请使用 {@link ILIB_DeviceSearchItem.symbol | symbol} 替代 */ symbolUuid: string; /** 关联符号 */ symbol: { name: string; uuid: string; libraryUuid: string }; /** * 关联封装名称 * * @deprecated 请使用 {@link ILIB_DeviceSearchItem.footprint | footprint} 替代 */ footprintName?: string; /** * 关联封装 UUID * * @deprecated 请使用 {@link ILIB_DeviceSearchItem.footprint | footprint} 替代 */ footprintUuid: string; /** 关联封装 */ footprint?: { name: string; uuid: string; libraryUuid: string }; /** * 关联 3D 模型名称 * * @deprecated 请使用 {@link ILIB_DeviceSearchItem.model3D | model3D} 替代 */ model3DName?: string; /** * 关联 3D 模型 UUID * * @deprecated 请使用 {@link ILIB_DeviceSearchItem.model3D | model3D} 替代 */ model3DUuid: string; /** 关联 3D 模型 */ model3D?: { name: string; uuid: string; libraryUuid: string }; /** 关联图片 UUID */ imageUuid?: string | string[]; /** 描述 */ description?: string; /** 其它属性 */ otherProperty?: Record<string, boolean | number | string | undefined>; }"
	],
	"ILIB_DevicePropertiesForSearch": [
		"interface ILIB_DevicePropertiesForSearch { /** 器件名称 */ name?: string; /** 值 */ value?: string; /** 关联符号名称 */ symbolName?: string; /** 关联封装名称 */ footprintName?: string; /** 供应商封装名称 */ supplierFootprint?: string; /** 供应商编号 */ supplierId?: string; /** 料号 */ partNumber?: string; /** 元件编码 */ partCode?: string; }"
	],
	"ILIB_FootprintItem": [
		"interface ILIB_FootprintItem { /** 库类型 */ readonly libraryType: ELIB_LibraryType.FOOTPRINT; /** 封装 UUID */ uuid: string; /** 所属库 UUID */ libraryUuid: string; /** 封装名称 */ name: string; /** 分类 */ classification?: ILIB_ClassificationIndex | Array<string>; /** 描述 */ description?: string; /** * 关联 3D 模型 * * ADD since v4.1.22 */ model3D?: { name: string; uuid: string; libraryUuid: string }; /** 其它属性 */ otherProperty?: Record<string, boolean | number | string | undefined>; }"
	],
	"ILIB_FootprintSearchItem": [
		"interface ILIB_FootprintSearchItem { /** 封装 UUID */ uuid: string; /** 所属库 UUID */ libraryUuid: string; /** 分类 */ classification?: ILIB_ClassificationIndex | Array<string>; /** 排序 */ ordinal: number; /** 封装名称 */ name: string; /** 描述 */ description?: string; /** 更新时间戳 */ updateTimestamp: number; /** 归属 */ ascription: string; /** 前次修改者 */ lastModifiedBy: string; }"
	],
	"ILIB_FootprintPropertiesForSearch": [
		"interface ILIB_FootprintPropertiesForSearch { /** 封装名称 */ name?: string; }"
	],
	"IPCB_DocumentBBox": [
		"interface IPCB_DocumentBBox { /** 左边界 X 坐标 */ minX: number; /** 下边界 Y 坐标 */ minY: number; /** 右边界 X 坐标 */ maxX: number; /** 上边界 Y 坐标 */ maxY: number; }"
	],
	"ELIB_FootprintPadShape": [
		"enum ELIB_FootprintPadShape { /** 椭圆（宽高相等时为正圆） */ ELLIPSE = 'ELLIPSE', /** 矩形 */ RECT = 'RECT', /** 长圆（胶囊形） */ OVAL = 'OVAL', /** 多边形 */ POLYGON = 'POLYGON', }"
	],
	"ELIB_FootprintPadType": [
		"enum ELIB_FootprintPadType { /** 普通焊盘 */ NORMAL = 'NORMAL', /** 测试点 */ TEST = 'TEST', /** 标识点 */ MARKER = 'MARKER', }"
	],
	"ILIB_FootprintPadGeometry": [
		"interface ILIB_FootprintPadGeometry { /** 焊盘 ID（封装内唯一） */ padId: string; /** 焊盘编号，如 `1` / `A1` */ padNumber: string; /** 焊盘形状 */ shape: ELIB_FootprintPadShape; /** 焊盘功能 */ type: ELIB_FootprintPadType; /** 是否金属化孔 */ plated: boolean; /** 孔类型，无孔时省略 */ holeType?: 'ROUND' | 'RECT' | 'SLOT' | 'ROUND_RECT' | 'HEXAGON' | 'OCTAGON'; /** 中心点 X 坐标 */ x: number; /** 中心点 Y 坐标 */ y: number; /** 旋转角度 */ rotation: number; /** 宽度（圆形的直径同样记录在此字段） */ width: number; /** 高度 */ height: number; /** * 层标识列表 * * @remarks 通孔焊盘覆盖多层，表贴焊盘通常只有单层；取值与 `pcb_Layer` 的层 ID 一致 */ layerIds: Array<number>; /** * 焊盘自身包围盒 * * @remarks 已含旋转后的实际外廓，用于间距与重叠判断 */ bbox: IPCB_DocumentBBox; /** * 钻孔直径 * * @remarks 仅通孔与定位孔携带 */ holeDiameter?: number; /** * 槽孔尺寸 * * @remarks 仅槽孔携带，表示槽长与槽宽 */ slotSize?: { length: number; width: number }; }"
	],
	"ILIB_FootprintGeometry": [
		"interface ILIB_FootprintGeometry { /** 封装 UUID */ uuid: string; /** * 本体包围盒 * * @remarks 仅覆盖丝印与图形，用于判断元件之间的视觉重叠 */ bodyBBox: IPCB_DocumentBBox; /** * 整体包围盒 * * @remarks 覆盖丝印、焊盘与 3D 轮廓，用于布局占位 */ fullBBox: IPCB_DocumentBBox; /** * 占位区域包围盒 * * @remarks 对应封装外形占位（Courtyard），用于最小间距校验；当前版本不返回该字段 */ courtyardBBox?: IPCB_DocumentBBox; /** 焊盘几何列表 */ pads: Array<ILIB_FootprintPadGeometry>; /** * 3D 模型包围盒 * * @remarks 用于 3D 场景中的空间占用估算；当前版本不返回该字段 */ model3DBBox?: IPCB_DocumentBBox; }"
	],
	"ILIB_LibraryInfo": [
		"interface ILIB_LibraryInfo { /** 库名称 */ name: string; /** 库 UUID */ uuid: string; }"
	],
	"ILIB_ProjectLibraryUpdateOptions": [
		"interface ILIB_ProjectLibraryUpdateOptions { /** 目标工程 UUID */ projectUuid: string; /** * 待更新的工程库对象 UUID 列表 * * @remarks 省略时更新该工程库中全部可更新对象；传入时仅处理列表内的对象，未匹配到的 UUID 会被忽略 */ primitiveIds?: Array<string>; /** * 按名称匹配时使用的库来源顺序 * * @remarks 仅 {@link ELIB_ProjectLibraryUpdateMode.NAME | NAME} 模式生效，顺序即匹配优先级，取首个命中项； * 省略时取 {@link LIB_LibrariesList.getPreferredLibraryPaths | getPreferredLibraryPaths} 的当前配置 */ libraryPaths?: Array<string>; }"
	],
	"ELIB_ProjectLibraryUpdateMode": [
		"enum ELIB_ProjectLibraryUpdateMode { /** 按来源匹配：沿用工程库对象自身记录的来源库（对象 UUID + 库路径）更新 */ SOURCE = 'source', /** 按名称匹配：类型一致且名称完全一致，在优先库路径中按顺序检索，取首个命中项更新 */ NAME = 'name', }"
	],
	"ILIB_ProjectLibraryUpdateResult": [
		"interface ILIB_ProjectLibraryUpdateResult { /** 目标工程 UUID */ projectUuid: string; /** 本次使用的更新方式 */ mode: ELIB_ProjectLibraryUpdateMode; /** 已更新的器件 UUID 列表 */ updatedDevices: Array<string>; /** 已更新的符号 UUID 列表 */ updatedSymbols: Array<string>; /** 已更新的封装 UUID 列表 */ updatedFootprints: Array<string>; /** 未找到可更新来源的对象 UUID 列表（按名称匹配时即「未找到同名对象」） */ notFound: Array<string>; /** 更新失败的对象 UUID 列表 */ failed: Array<string>; }"
	],
	"ILIB_ExtendLibraryClassificationIndex": [
		"interface ILIB_ExtendLibraryClassificationIndex { /** 一级分类名称 */ primaryClassificationName?: string; /** 一级分类 UUID */ primaryClassificationUuid?: string; /** 二级分类名称 */ secondaryClassificationName?: string; /** 二级分类 UUID */ secondaryClassificationUuid?: string; }"
	],
	"ILIB_ExtendLibrarySearchProperty": [
		"interface ILIB_ExtendLibrarySearchProperty<T> { /** 页数 */ page?: number; /** 单页条目数 */ pageSize?: number; /** 查询参数 */ query: T & { wd?: string; listByTitles?: Array<string>; classification?: ILIB_ExtendLibraryClassificationIndex | Array<string> }; }"
	],
	"ILIB_ExtendLibrarySearchResult": [
		"interface ILIB_ExtendLibrarySearchResult<T> { /** 总条目数 */ count: number; /** 结果列表 */ lists: Array<T>; /** 当前页数 */ page: number; /** 单页条目数 */ pageSize: number; /** 总页数 */ totalPage: number; }"
	],
	"ILIB_ExtendLibraryFunctions": [
		"interface ILIB_ExtendLibraryFunctions { /** * 获取详细信息 * * @param uuid - UUID（或以 name 作为 uuid，由外部库扩展开发者实现） * @returns 库元素详细信息 */ getDetail: (uuid: string) => Promise<any>; /** * 获取分类树 * * @returns 分类树 */ getClassificationTree: () => Promise<Array<{ name: string; uuid?: string; children?: Array<{ name: string; uuid?: string }> | undefined }>>; /** * 获取列表 * * @param props - 搜索参数 * @returns 库元素列表 */ getList: (props: ILIB_ExtendLibrarySearchProperty<any>) => Promise<ILIB_ExtendLibrarySearchResult<any>>; }"
	],
	"ILIB_ExtendLibraryItemIndex": [
		"interface ILIB_ExtendLibraryItemIndex { /** 库 UUID */ uuid?: string; /** 库名称 */ name: string; }"
	],
	"ILIB_ExtendLibraryItem": [
		"interface ILIB_ExtendLibraryItem extends ILIB_ExtendLibraryItemIndex { /** 库文件地址 */ url?: string; /** 库文件数据 */ data?: string | Blob; }"
	],
	"ELIB_PreviewType": [
		"enum ELIB_PreviewType { /** 符号预览 */ SYMBOL = 'S', /** 封装预览 */ FOOTPRINT = 'F', /** 产品实物预览 */ PRODUCT = 'P', /** 3D 预览 */ MODEL_3D = '3D', }"
	],
	"ILIB_ExtendLibraryDeviceFunctions": [
		"interface ILIB_ExtendLibraryDeviceFunctions extends ILIB_ExtendLibraryFunctions { getList: (props: ILIB_ExtendLibrarySearchProperty<{ attributes?: Record<string, string>; symbolType?: ELIB_SymbolType }>) => Promise<ILIB_ExtendLibrarySearchResult<ILIB_ExtendLibraryItemIndex & { classification?: ILIB_ExtendLibraryClassificationIndex | Array<string>; symbol?: ILIB_ExtendLibraryItem & { symbolType: ELIB_SymbolType }; footprint?: ILIB_ExtendLibraryItem; /** * 关联的备选符号列表 * * ADD since EDA v4.2 */ symbols?: Array<ILIB_ExtendLibraryItem & { symbolType: ELIB_SymbolType }>; /** * 关联的备选封装列表 * * ADD since EDA v4.2 */ footprints?: Array<ILIB_ExtendLibraryItem>; model3d?: ILIB_ExtendLibraryItemIndex & { adjustment?: { size?: { x: number; y: number; z: number }; rotation?: { x: number; y: number; z: number }; offset?: { x: number; y: number; z: number } } }; /** */ images?: Array<ILIB_ExtendLibraryItem>; /** * @deprecated - 使用 attributes['Value'] 替代 */ value?: string; /** * @deprecated - 使用 attributes['Supplier Part'] 替代 */ supplierPart?: string; /** * @deprecated - 使用 attributes['Manufacturer'] 替代 */ manufacturer?: string; description?: string; updateTime?: number; createTime?: number; attributes?: Record<string, string>; }>>; /** * 获取支持的符号类型 * * @returns 符号类型数组 */ getSupportedSymbolTypes: () => Promise<Array<ELIB_SymbolType>>; /** * 获取支持的预览类型 * * @returns 预览类型数组 */ getSupportedPreviewTypes: () => Promise<Array<ELIB_PreviewType>>; }"
	],
	"ILIB_ExtendLibraryUserIndex": [
		"interface ILIB_ExtendLibraryUserIndex { /** 用户名称 */ name?: string; /** 嘉立创 EDA 系统内的用户 UUID */ uuid?: string; }"
	],
	"ILIB_ExtendLibrarySearchResultDataLine": [
		"interface ILIB_ExtendLibrarySearchResultDataLine { classification?: ILIB_ExtendLibraryClassificationIndex | Array<string>; description?: string; version?: string; updateTime?: number; createTime?: number; creator?: ILIB_ExtendLibraryUserIndex; modifier?: ILIB_ExtendLibraryUserIndex; owner?: ILIB_ExtendLibraryUserIndex; }"
	],
	"ILIB_ExtendLibrarySymbolFunctions": [
		"interface ILIB_ExtendLibrarySymbolFunctions extends ILIB_ExtendLibraryFunctions { getList: (props: ILIB_ExtendLibrarySearchProperty<{ symbolType?: ELIB_SymbolType }>) => Promise<ILIB_ExtendLibrarySearchResult<ILIB_ExtendLibraryItem & ILIB_ExtendLibrarySearchResultDataLine & { symbolType: ELIB_SymbolType }>>; /** * 获取支持的符号类型 * * @returns 符号类型数组 */ getSupportedSymbolTypes: () => Promise<Array<ELIB_SymbolType>>; }"
	],
	"ILIB_ExtendLibraryFootprintFunctions": [
		"interface ILIB_ExtendLibraryFootprintFunctions extends ILIB_ExtendLibraryFunctions { getList: (props: ILIB_ExtendLibrarySearchProperty<{ }>) => Promise<ILIB_ExtendLibrarySearchResult<ILIB_ExtendLibraryItem & ILIB_ExtendLibrarySearchResultDataLine>>; }"
	],
	"ILIB_ExtendLibraryCbbFunctions": [
		"interface ILIB_ExtendLibraryCbbFunctions extends ILIB_ExtendLibraryFunctions { getList: (props: any) => Promise<ILIB_ExtendLibrarySearchResult<ILIB_ExtendLibraryItem & ILIB_ExtendLibrarySearchResultDataLine & { schematics?: Array<{ uuid: string; name: string; updateTime: string; description?: string }>; pcbs?: Array<{ uuid: string; name: string; updateTime: number; thumb?: string; createTime?: number; creator?: ILIB_ExtendLibraryUserIndex; modifier?: ILIB_ExtendLibraryUserIndex; description?: string }>; boards?: Array<{ pcbUuid: string; schUuid: string; name: string }>; sheets?: Array<{ uuid: string; name: string; belongSchematicUuid: string; updateTime: number; thumb?: string; createTime?: number; creator?: ILIB_ExtendLibraryUserIndex; modifier?: ILIB_ExtendLibraryUserIndex; description?: string }> }>>; }"
	],
	"ILIB_ExtendLibrary3DModelFunctions": [
		"interface ILIB_ExtendLibrary3DModelFunctions extends ILIB_ExtendLibraryFunctions { getList: (props: ILIB_ExtendLibrarySearchProperty<{ }>) => Promise<ILIB_ExtendLibrarySearchResult<ILIB_ExtendLibraryItemIndex & ILIB_ExtendLibrarySearchResultDataLine & { modelType: 'step' }>>; }"
	],
	"ILIB_RegisterExtendLibraryProps": [
		"interface ILIB_RegisterExtendLibraryProps { /** * 各资源类型是否允许另存为 * * @remarks * 缺省视为允许，显式传 `false` 的项将禁止该类型资源被另存为（本地/云端均生效） */ saveAs?: { /** 器件是否允许另存为 */ device?: boolean; /** 符号是否允许另存为 */ symbol?: boolean; /** 封装是否允许另存为 */ footprint?: boolean; /** 复用模块是否允许另存为 */ cbb?: boolean; /** 3D 模型是否允许另存为 */ model3d?: boolean; }; }"
	],
	"ILIB_PanelLibraryItem": [
		"interface ILIB_PanelLibraryItem { /** 库类型 */ readonly libraryType: ELIB_LibraryType.PANEL_LIBRARY; /** 面板库 UUID */ uuid: string; /** 所属库 UUID */ libraryUuid: string; /** 面板库名称 */ name: string; /** 分类 */ classification?: ILIB_ClassificationIndex | Array<string>; /** 描述 */ description?: string; }"
	],
	"ILIB_PanelLibrarySearchItem": [
		"interface ILIB_PanelLibrarySearchItem { /** 面板库 UUID */ uuid: string; /** 所属库 UUID */ libraryUuid: string; /** 分类 */ classification?: ILIB_ClassificationIndex | Array<string>; /** 排序 */ ordinal: number; /** 面板库名称 */ name: string; /** 描述 */ description?: string; /** 更新时间戳 */ updateTimestamp: number; /** 归属 */ ascription: string; /** 前次修改者 */ lastModifiedBy: string; }"
	],
	"ILIB_LibraryItem": [
		"interface ILIB_LibraryItem { /** UUID */ uuid: string; /** 库类型 */ libraryType: ELIB_LibraryType; /** 所属库 UUID */ libraryUuid?: string; }"
	],
	"ELIB_SimulationModelType": [
		"enum ELIB_SimulationModelType { /** Ngspice */ NGSPICE = 'Ngspice', /** SimulIDE */ SIMULIDE = 'SimulIDE', }"
	],
	"ILIB_SimulationModelItem": [
		"interface ILIB_SimulationModelItem { /** 库类型 */ readonly libraryType: ELIB_LibraryType.SIMULATION_MODEL_NGSPICE | ELIB_LibraryType.SIMULATION_MODEL_SIMULIDE; /** 仿真模型 UUID */ uuid: string; /** 所属库 UUID */ libraryUuid: string; /** 仿真模型名称 */ name: string; /** 仿真模型数据 */ modelData: string; /** 仿真模型分类 */ modelCategory: string; /** 仿真模型引脚 */ modelPin: string; /** 分类 */ classification?: Array<string>; /** 仿真模型类型 */ type: ELIB_SimulationModelType; /** 描述 */ description?: string; }"
	],
	"ILIB_SimulationModelSearchItem": [
		"interface ILIB_SimulationModelSearchItem { /** 仿真模型 UUID */ uuid: string; /** 所属库 UUID */ libraryUuid: string; /** 分类 */ classification?: Array<string>; /** 排序 */ ordinal: number; /** 仿真模型名称 */ name: string; /** 仿真模型类型 */ type: ELIB_SimulationModelType; /** 描述 */ description?: string; /** 更新时间戳 */ updateTimestamp: number; /** 归属 */ ascription: string; /** 前次修改者 */ lastModifiedBy: string; }"
	],
	"ILIB_SymbolSearchItem": [
		"interface ILIB_SymbolSearchItem { /** 符号 UUID */ uuid: string; /** 所属库 UUID */ libraryUuid: string; /** 分类 */ classification?: ILIB_ClassificationIndex | Array<string>; /** 排序 */ ordinal: number; /** 符号名称 */ name: string; /** 符号类型 */ type: ELIB_SymbolType; /** 描述 */ description?: string; /** 更新时间戳 */ updateTimestamp: number; /** 归属 */ ascription: string; /** 前次修改者 */ lastModifiedBy: string; }"
	],
	"ILIB_SymbolPropertiesForSearch": [
		"interface ILIB_SymbolPropertiesForSearch { /** 符号名称 */ name?: string; }"
	],
	"ISCH_DocumentBBox": [
		"interface ISCH_DocumentBBox { /** 左边界 X 坐标 */ minX: number; /** 下边界 Y 坐标 */ minY: number; /** 右边界 X 坐标 */ maxX: number; /** 上边界 Y 坐标 */ maxY: number; }"
	],
	"ELIB_SymbolPinSide": [
		"enum ELIB_SymbolPinSide { /** 从符号本体左侧引出 */ LEFT = 'left', /** 从符号本体右侧引出 */ RIGHT = 'right', /** 从符号本体上侧引出 */ TOP = 'top', /** 从符号本体下侧引出 */ BOTTOM = 'bottom', /** 无法判定（如引脚嵌套在图形内部） */ UNKNOWN = 'unknown', }"
	],
	"ESCH_PrimitivePinType": [
		"enum ESCH_PrimitivePinType { /** 输入 */ IN = 'IN', /** 输出 */ OUT = 'OUT', /** 双向 */ BI = 'BI', /** 无源 */ PASSIVE = 'Passive', /** 开集电极 */ OPEN_COLLECTOR = 'Open Collector', /** 开发射极 */ OPEN_EMITTER = 'Open Emitter', /** 电源 */ POWER = 'Power', /** 地 */ GROUND = 'Ground', /** 高阻 */ HIZ = 'HIZ', /** 信号终端 */ TERMINATOR = 'Terminator', /** 未定义 */ UNDEFINED = 'Undefined', }"
	],
	"ILIB_SymbolPinGeometry": [
		"interface ILIB_SymbolPinGeometry { /** 引脚 ID（符号内唯一） */ pinId: string; /** 引脚号 */ pinNumber: string; /** 引脚名 */ pinName: string; /** 连接点 X 坐标（导线接入位置） */ x: number; /** 连接点 Y 坐标 */ y: number; /** * 引脚朝向角度 * * @remarks * 取值为 `0` / `90` / `180` / `270`，与引脚图元的 `rotation` 字段含义一致； * 需要语义化的方位判断时改用 {@link ILIB_SymbolPinGeometry.side | side} */ rotation: number; /** * 引脚所在边 * * @remarks 由 {@link ILIB_SymbolPinGeometry.rotation | rotation} 归并得到，可据此决定引出线方向，无需自行比较引脚坐标与包围盒 */ side: ELIB_SymbolPinSide; /** 引脚长度（从本体边缘到连接点） */ length: number; /** * 引脚电气方向 * * @remarks 与引脚图元使用同一套枚举 {@link ESCH_PrimitivePinType}，两者取值完全一致 */ direction: ESCH_PrimitivePinType; }"
	],
	"ILIB_SymbolTextAnchor": [
		"interface ILIB_SymbolTextAnchor { /** 文本对应的属性键，如 `Designator` / `Value` / `Name` */ key: string; /** 锚点 X 坐标 */ x: number; /** 锚点 Y 坐标 */ y: number; /** 旋转角度 */ rotation: number; /** 水平对齐方式 */ alignHorizontal?: 'left' | 'center' | 'right'; /** 垂直对齐方式 */ alignVertical?: 'top' | 'middle' | 'bottom'; }"
	],
	"ILIB_SymbolGeometry": [
		"interface ILIB_SymbolGeometry { /** 符号 UUID */ uuid: string; /** 子部件名称（多子部件符号为对应部件，单子部件符号省略） */ subPartName?: string; /** * 本体包围盒 * * @remarks 仅覆盖符号图形，不含引脚伸出部分，用于判断导线是否穿过符号本体 */ bodyBBox: ISCH_DocumentBBox; /** * 整体包围盒 * * @remarks 覆盖图形与全部引脚，用于布局占位与符号之间的避让计算 */ fullBBox: ISCH_DocumentBBox; /** 引脚几何列表 */ pins: Array<ILIB_SymbolPinGeometry>; /** * 文本锚点列表 * * @remarks 用于在布局阶段判断位号 / 值文本是否压住导线；未定义文本样式的符号可能为空数组 */ textAnchors: Array<ILIB_SymbolTextAnchor>; }"
	],
	"EPCB_DocumentRatlineCalculatingActiveStatus": [
		"enum EPCB_DocumentRatlineCalculatingActiveStatus { /** 启用 */ ACTIVE = 'active', /** 停用 */ INACTIVE = 'inactive', }"
	],
	"EPCB_DocumentCanvasUpdateCalculationActiveStatus": [
		"enum EPCB_DocumentCanvasUpdateCalculationActiveStatus { /** 启用 */ ACTIVE = 'active', /** 停用 */ INACTIVE = 'inactive', }"
	],
	"EPCB_PrimitiveType": [
		"enum EPCB_PrimitiveType { /** 圆弧线 */ ARC = 'Arc', /** 器件 */ COMPONENT = 'Component', /** 焊盘 */ PAD = 'Pad', /** 器件焊盘 */ COMPONENT_PAD = 'ComponentPad', /** 折线 */ POLYLINE = 'Polyline', /** 覆铜边框 */ POUR = 'Pour', /** 填充 */ FILL = 'Fill', /** 区域 */ REGION = 'Region', /** 直线 */ LINE = 'Line', /** 过孔 */ VIA = 'Via', /** 尺寸标注 */ DIMENSION = 'Dimension', /** 图像 */ IMAGE = 'Image', /** 二进制内嵌对象 */ OBJECT = 'Object', /** 覆铜填充 */ POURED = 'Poured', /** 文本 */ STRING = 'String', /** 属性 */ ATTRIBUTE = 'Attribute', }"
	],
	"IPCB_Primitive": [
		"interface IPCB_Primitive { getState_PrimitiveType: () => EPCB_PrimitiveType; getState_PrimitiveId: () => string; create: () => IPCB_Primitive | Promise<IPCB_Primitive>; toAsync: () => IPCB_Primitive; toSync: () => IPCB_Primitive; isAsync: () => boolean; reset: () => IPCB_Primitive | Promise<IPCB_Primitive>; done: () => IPCB_Primitive | Promise<IPCB_Primitive>; }"
	],
	"EPCB_AutoRoutingCornerStyle": [
		"enum EPCB_AutoRoutingCornerStyle { /** 45 度 */ DEGREE_45 = 0, /** 90 度 */ DEGREE_90 = 1, }"
	],
	"EPCB_AutoRoutingExistingPrimitiveMode": [
		"enum EPCB_AutoRoutingExistingPrimitiveMode { /** 保留已有导线和过孔（在其基础上继续布线） */ KEEP = 'keep', /** 移除已有导线和过孔（推倒重布） */ REMOVE = 'remove', }"
	],
	"EPCB_AutoRoutingOptimization": [
		"enum EPCB_AutoRoutingOptimization { /** 优先布通率（尽可能完成所有网络） */ COMPLETION = 1, /** 优先布线速度 */ FASTER = 0, }"
	],
	"EPCB_LayerId": [
		"enum EPCB_LayerId { /** 顶层 */ TOP = 1, /** 顶层丝印层 */ TOP_SILKSCREEN = 3, /** 顶层阻焊层 */ TOP_SOLDER_MASK = 5, /** 顶层锡膏（助焊）层 */ TOP_PASTE_MASK = 7, /** 顶层装配层 */ TOP_ASSEMBLY = 9, /** 顶层 FPC 补强层 */ TOP_STIFFENER = 58, /** 底层 */ BOTTOM = 2, /** 底层丝印层 */ BOTTOM_SILKSCREEN = 4, /** 底层阻焊层 */ BOTTOM_SOLDER_MASK = 6, /** 底层锡膏（助焊）层 */ BOTTOM_PASTE_MASK = 8, /** 底层装配层 */ BOTTOM_ASSEMBLY = 10, /** 底层 FPC 补强层 */ BOTTOM_STIFFENER = 59, /** 板框层 */ BOARD_OUTLINE = 11, /** 多层 */ MULTI = 12, /** 文档层 */ DOCUMENT = 13, /** 机械层 */ MECHANICAL = 14, /** 飞线层 */ RATLINE = 57, /** 内层 1 */ INNER_1 = 15, /** 内层 2 */ INNER_2 = 16, /** 内层 3 */ INNER_3 = 17, /** 内层 4 */ INNER_4 = 18, /** 内层 5 */ INNER_5 = 19, /** 内层 6 */ INNER_6 = 20, /** 内层 7 */ INNER_7 = 21, /** 内层 8 */ INNER_8 = 22, /** 内层 9 */ INNER_9 = 23, /** 内层 10 */ INNER_10 = 24, /** 内层 11 */ INNER_11 = 25, /** 内层 12 */ INNER_12 = 26, /** 内层 13 */ INNER_13 = 27, /** 内层 14 */ INNER_14 = 28, /** 内层 15 */ INNER_15 = 29, /** 内层 16 */ INNER_16 = 30, /** 内层 17 */ INNER_17 = 31, /** 内层 18 */ INNER_18 = 32, /** 内层 19 */ INNER_19 = 33, /** 内层 20 */ INNER_20 = 34, /** 内层 21 */ INNER_21 = 35, /** 内层 22 */ INNER_22 = 36, /** 内层 23 */ INNER_23 = 37, /** 内层 24 */ INNER_24 = 38, /** 内层 25 */ INNER_25 = 39, /** 内层 26 */ INNER_26 = 40, /** 内层 27 */ INNER_27 = 41, /** 内层 28 */ INNER_28 = 42, /** 内层 29 */ INNER_29 = 43, /** 内层 30 */ INNER_30 = 44, /** 自定义层 1 */ CUSTOM_1 = 71, /** 自定义层 2 */ CUSTOM_2 = 72, /** 自定义层 3 */ CUSTOM_3 = 73, /** 自定义层 4 */ CUSTOM_4 = 74, /** 自定义层 5 */ CUSTOM_5 = 75, /** 自定义层 6 */ CUSTOM_6 = 76, /** 自定义层 7 */ CUSTOM_7 = 77, /** 自定义层 8 */ CUSTOM_8 = 78, /** 自定义层 9 */ CUSTOM_9 = 79, /** 自定义层 10 */ CUSTOM_10 = 80, /** 自定义层 11 */ CUSTOM_11 = 81, /** 自定义层 12 */ CUSTOM_12 = 82, /** 自定义层 13 */ CUSTOM_13 = 83, /** 自定义层 14 */ CUSTOM_14 = 84, /** 自定义层 15 */ CUSTOM_15 = 85, /** 自定义层 16 */ CUSTOM_16 = 86, /** 自定义层 17 */ CUSTOM_17 = 87, /** 自定义层 18 */ CUSTOM_18 = 88, /** 自定义层 19 */ CUSTOM_19 = 89, /** 自定义层 20 */ CUSTOM_20 = 90, /** 自定义层 21 */ CUSTOM_21 = 91, /** 自定义层 22 */ CUSTOM_22 = 92, /** 自定义层 23 */ CUSTOM_23 = 93, /** 自定义层 24 */ CUSTOM_24 = 94, /** 自定义层 25 */ CUSTOM_25 = 95, /** 自定义层 26 */ CUSTOM_26 = 96, /** 自定义层 27 */ CUSTOM_27 = 97, /** 自定义层 28 */ CUSTOM_28 = 98, /** 自定义层 29 */ CUSTOM_29 = 99, /** 自定义层 30 */ CUSTOM_30 = 100, /** 夹层（介电基板）1 */ SUBSTRATE_1 = 101, /** 孔层（焊盘、过孔的内孔） */ HOLE = 47, /** 元件外形层 */ COMPONENT_SHAPE = 48, /** 元件标识层 */ COMPONENT_MARKING = 49, /** 引脚焊接层 */ PIN_SOLDERING = 50, /** 引脚悬空层 */ PIN_FLOATING = 51, /** 元件模型层 */ COMPONENT_MODEL = 52, /** 3D 外壳边框层 */ SHELL_3D_OUTLINE = 53, /** 3D 外壳顶层 */ SHELL_3D_TOP = 54, /** 3D 外壳底层 */ SHELL_3D_BOTTOM = 55, /** 钻孔图层 */ DRILL_DRAWING = 56, }"
	],
	"TPCB_LayersOfInner": [
		"type TPCB_LayersOfInner = EPCB_LayerId.INNER_1 | EPCB_LayerId.INNER_2 | EPCB_LayerId.INNER_3 | EPCB_LayerId.INNER_4 | EPCB_LayerId.INNER_5 | EPCB_LayerId.INNER_6 | EPCB_LayerId.INNER_7 | EPCB_LayerId.INNER_8 | EPCB_LayerId.INNER_9 | EPCB_LayerId.INNER_10 | EPCB_LayerId.INNER_11 | EPCB_LayerId.INNER_12 | EPCB_LayerId.INNER_13 | EPCB_LayerId.INNER_14 | EPCB_LayerId.INNER_15 | EPCB_LayerId.INNER_16 | EPCB_LayerId.INNER_17 | EPCB_LayerId.INNER_18 | EPCB_LayerId.INNER_19 | EPCB_LayerId.INNER_20 | EPCB_LayerId.INNER_21 | EPCB_LayerId.INNER_22 | EPCB_LayerId.INNER_23 | EPCB_LayerId.INNER_24 | EPCB_LayerId.INNER_25 | EPCB_LayerId.INNER_26 | EPCB_LayerId.INNER_27 | EPCB_LayerId.INNER_28 | EPCB_LayerId.INNER_29 | EPCB_LayerId.INNER_30;"
	],
	"TPCB_LayersOfCopper": [
		"type TPCB_LayersOfCopper = TPCB_LayersOfInner | EPCB_LayerId.TOP | EPCB_LayerId.BOTTOM;"
	],
	"IPCB_AutoRoutingProps": [
		"interface IPCB_AutoRoutingProps { /** * 布线网络 * * @remarks 指定需要参与自动布线的网络名称数组；如不传入或传入空数组，则对所有未布线的网络进行自动布线 */ RoutingNets?: 'selected' | 'selectedComponents' | Array<string>; /** * 布线拐角风格 * * @remarks 指定自动布线使用的拐角风格，默认为 45 度 */ cornerStyle?: EPCB_AutoRoutingCornerStyle; /** * 已有导线/过孔的处理方式 * * @remarks 指定对画布上已有导线和过孔的处理方式，默认为保留 */ existingPrimitiveMode?: EPCB_AutoRoutingExistingPrimitiveMode; /** * 效果优先级 * * @remarks 指定自动布线的优化目标，默认为布通率 */ optimization?: EPCB_AutoRoutingOptimization; /** * 布线图层 * * @remarks 指定允许参与自动布线的图层 ID 数组；如不传入，则使用当前 PCB 的所有可用信号层 */ layers?: Array<TPCB_LayersOfCopper>; /** * 忽略网络 * * @remarks 指定需要忽略（不参与自动布线）的网络名称数组；如不传入，则不忽略任何网络 */ ignoreNets?: Array<string>; }"
	],
	"IPCB_AutoRoutingResult": [
		"interface IPCB_AutoRoutingResult { /** * 自动布线是否成功启动 * * @remarks 仅表示布线流程是否正常发起并走完，不代表所有网络都布通；判断布通情况请看 `successNetsCount` 与 `failedNets` */ success: boolean; /** * 参与本次自动布线的网络总数 * * @remarks 统计口径受入参过滤影响：`props.layers` 会剔除停用层上的网络，`props.RoutingNets` / `ignoreNets` 会收窄或排除网络， * 因此该值可能小于全板网络总数，不能直接当作全板网络数使用 */ totalNetsCount: number; /** 成功完成布线的网络数量，与 `totalNetsCount` 同口径 */ successNetsCount: number; /** 未能完成布线的网络名称列表 */ failedNets: Array<string>; /** 自动布线耗时（毫秒） */ duration: number; }"
	],
	"IPCB_AutoLayoutResult": [
		"interface IPCB_AutoLayoutResult { /** 自动布局是否成功启动 */ success: boolean; /** 参与自动布局的器件总数 */ totalComponentsCount: number; /** 成功完成布局的器件数量 */ successComponentsCount: number; /** 未能完成布局的器件图元 ID 列表 */ failedComponents: Array<string>; /** 自动布局耗时（毫秒） */ duration: number; }"
	],
	"ISYS_JobHandle": [
		"interface ISYS_JobHandle { /** 作业 ID */ jobId: string; }"
	],
	"ESYS_JobState": [
		"enum ESYS_JobState { /** 排队等待执行 */ QUEUED = 'queued', /** 执行中 */ RUNNING = 'running', /** 已完成 */ COMPLETED = 'completed', /** 已取消 */ CANCELED = 'canceled', /** 执行失败 */ FAILED = 'failed', }"
	],
	"ISYS_JobStatus": [
		"interface ISYS_JobStatus { /** 作业 ID */ jobId: string; /** 作业状态 */ state: ESYS_JobState; /** 进度（`0` - `100`，整数百分比） */ progress: number; /** 结构化错误信息（作业失败时携带） */ error?: { /** 错误码 */ code: string; /** 错误描述 */ message: string; }; /** 中间结果是否已提交（如自动布线超时 / 失败后中间几何是否已落盘） */ partial?: boolean; }"
	],
	"ISYS_JobLogEntry": [
		"interface ISYS_JobLogEntry { /** 日志产生时间（毫秒时间戳） */ at: number; /** 日志级别（`info` / `warn` / `error`） */ level: string; /** 错误码（仅 `level` 为 `error` 时可能携带） */ code?: string; /** 日志内容 */ message: string; }"
	],
	"IPCB_AutoRouteIterationData": [
		"interface IPCB_AutoRouteIterationData { /** 迭代 ID */ iterationId: number; /** 迭代阶段 */ stage: number; /** 当前进度 [0, 1] */ progress: number; /** 自动布线是否结束 */ finish?: boolean; /** 导线数据（引擎原始结构：path/layer/width/net） */ traces: Array<Record<string, unknown>>; /** 过孔数据（引擎原始结构：location/size/net） */ vias: Array<Record<string, unknown>>; /** 布通率 [0, 1] */ routabitity?: number; /** 耗时 */ time?: string; /** 引擎其余字段透传 */ [key: string]: unknown; }"
	],
	"IPCB_AutoLayoutIterationData": [
		"interface IPCB_AutoLayoutIterationData { /** 边框数据 */ boardOutline?: unknown; /** 元件数据（designator → 位置/角度映射） */ components?: unknown; /** 是否完成 */ finish?: boolean; /** 当前进度 [0, 1] */ progress?: number; /** GA 适应度 */ fitness?: number; /** 当前代数 */ generation?: number; /** 总代数 */ generationsNum?: number; /** 引擎其余字段透传 */ [key: string]: unknown; }"
	],
	"IPCB_AutoJobProgress": [
		"interface IPCB_AutoJobProgress { /** 当前进度 [0, 1]（引擎最新一次迭代上报值） */ progress: number; /** 布通率 [0, 1]（仅自动布线作业携带，引擎最新一次迭代上报值） */ routabitity?: number; /** GA 适应度（仅自动布局作业携带） */ fitness?: number; /** 当前代数（仅自动布局作业携带） */ generation?: number; /** 总代数（仅自动布局作业携带） */ generationsNum?: number; }"
	],
	"IPCB_AutoJobSnapshot": [
		"interface IPCB_AutoJobSnapshot { /** 引擎基础日志（按作业归档的全量日志） */ logs: Array<ISYS_JobLogEntry>; /** 引擎当前迭代阶段的最优解（结构随作业引擎类型：布线为布线迭代数据，布局为布局迭代数据）；作业尚未上报过数据时为 `null` */ result: IPCB_AutoRouteIterationData | IPCB_AutoLayoutIterationData | null; /** 当前进度、布通率 / 适应度等统计数据；作业尚未上报过数据时为 `null` */ progress: IPCB_AutoJobProgress | null; }"
	],
	"IPCB_RatlineQueryOptions": [
		"interface IPCB_RatlineQueryOptions { /** 网络名称过滤 */ net?: string; /** 分页游标 */ cursor?: string; /** 单页数量上限，默认 `200` */ limit?: number; }"
	],
	"IPCB_PageResult": [
		"interface IPCB_PageResult<T> { /** 当前页数据 */ items: Array<T>; /** 下一页游标，无更多数据时为 `undefined` */ nextCursor?: string; /** 是否还有下一页 */ hasMore: boolean; /** 符合条件的总数 */ total?: number; }"
	],
	"IPCB_Ratline": [
		"interface IPCB_Ratline { /** 飞线 ID */ primitiveId: string; /** 网络名称 */ net: string; /** 起点图元 ID */ startId: string; /** 终点图元 ID */ endId: string; /** 起点坐标 */ start: { x: number; y: number }; /** 终点坐标 */ end: { x: number; y: number }; /** 飞线长度 */ length: number; /** 是否锁定 */ locked: boolean; }"
	],
	"IPCB_CommandGroupResult": [
		"interface IPCB_CommandGroupResult { /** 命令组 ID */ groupId: string; }"
	],
	"TPCB_FanoutType": [
		"type TPCB_FanoutType = 'BGA' | 'ViaInPad' | 'Top' | 'Bottom' | 'Left' | 'Right' | 'UpperLeft' | 'LowerLeft' | 'UpperRight' | 'LowerRight' | 'Outward' | 'Inward' | 'OutOrIn';"
	],
	"IPCB_FanoutOptions": [
		"interface IPCB_FanoutOptions { /** 参与扇出的器件 ID 数组 */ componentIds: Array<string>; /** 扇出方式 */ fanoutType: TPCB_FanoutType; /** 扇出操作类型，默认 `Add` */ operationType?: 'Add' | 'Remove'; /** BGA 扇出角度，默认 `45` */ bgaFanoutDirect?: '45' | '90'; /** 过孔与焊盘间距类型 */ viaPadSpacingType?: 'PadCenter' | 'Custom'; /** 过孔与焊盘间距 */ viaPadSpacing?: number; /** 最小通道间距 */ minChannelSpace?: number; /** 是否包含无网络焊盘，默认 `false` */ includeNoNet?: boolean; /** 是否仅扇出外侧两排，默认 `false` */ fanoutOuter2Rows?: boolean; /** 是否忽略 DRC，默认 `false` */ ignoreDRC?: boolean; /** 导线参数 */ track?: { /** 线宽规则类型 */ widthRuleType: 'FollowRule' | 'Custom'; /** 自定义线宽 */ width: number; }; /** 过孔参数 */ via?: { /** 过孔类型 */ type: 'Through' | 'Blind'; /** 盲孔名称 */ blindName?: string; /** 尺寸规则类型 */ sizeType: 'FollowRule' | 'Custom'; /** 自定义外径 */ outsideDiameter?: number; /** 自定义内径 */ insideDiameter?: number; }; }"
	],
	"IPCB_FanoutResult": [
		"interface IPCB_FanoutResult { /** 是否已接受扇出任务 */ accepted: boolean; /** 扇出作业 ID */ jobId?: string; }"
	],
	"IPCB_EqualLengthNetGroupItem": [
		"interface IPCB_EqualLengthNetGroupItem { /** 等长网络组名称 */ name: string; /** 网络名称数组 */ nets: Array<string>; /** 等长网络组颜色 */ color: { r: number; g: number; b: number; alpha: number } | null; }"
	],
	"IPCB_NetClassItem": [
		"interface IPCB_NetClassItem { /** 网络类名称 */ name: string; /** 网络名称数组 */ nets: Array<string>; /** 网络类颜色 */ color: { r: number; g: number; b: number; alpha: number } | null; }"
	],
	"IPCB_DifferentialPairItem": [
		"interface IPCB_DifferentialPairItem { /** 差分对名称 */ name: string; /** 正网络 */ positiveNet: string; /** 负网络 */ negativeNet: string; }"
	],
	"IPCB_PadPairGroupItem": [
		"interface IPCB_PadPairGroupItem { /** 焊盘对组名称 */ name: string; /** 焊盘对数组 */ padPairs: Array<[string, string]>; }"
	],
	"IPCB_PadPairMinWireLengthItem": [
		"interface IPCB_PadPairMinWireLengthItem { /** 焊盘对数组 */ padPair: [string, string]; /** 最短导线长度 */ minWireLength: number; }"
	],
	"IPCB_ViolationBase": [
		"interface IPCB_ViolationBase { /** 规则名称 */ ruleName: string; /** 错误类型 */ errorType: string; /** 关联图层 ID 数组 */ layerIds: Array<number>; /** 违规位置 */ position: { x: number; y: number }; /** 第一个关联对象 */ obj1: string; /** 第一个关联对象类型 */ obj1Type: string; /** 第二个关联对象 */ obj2?: string; /** 第二个关联对象类型 */ obj2Type?: string; }"
	],
	"IPCB_DrcViolation": [
		"interface IPCB_DrcViolation extends IPCB_ViolationBase { /** 违规说明 */ explanation: string; /** 最小间距 */ minDistance?: number; /** 实际间距 */ clearance?: number; /** 违规项 ID */ globalIndex: string; }"
	],
	"IPCB_DrcResult": [
		"interface IPCB_DrcResult { /** 检查状态 */ state: 'notChecked' | 'checking' | 'passed' | 'failed' | 'incomplete'; /** 违规总数 */ totalCount: number; /** 检查失败的规则数量，大于 `0` 表示结果不完整 */ failedItems: number; /** 违规明细 */ violations: Array<IPCB_DrcViolation>; /** 最近一次检查时间戳 */ checkedAt?: number; /** 分组统计（仅 `checkDetailed({ includeGroups: true })` 返回） */ groups?: Array<{ name: string; count: number }>; }"
	],
	"IPCB_DrcCheckDetailedOptions": [
		"interface IPCB_DrcCheckDetailedOptions { /** 是否在返回结果中包含分组信息 */ includeGroups?: boolean; }"
	],
	"EPCB_RightClickMenuTarget": [
		"enum EPCB_RightClickMenuTarget { /** 空白画布右击 */ CANVAS_BLANK = 'canvasBlank', /** 选中元件右击 */ SELECT_COMPONENT = 'selectComponent', /** 选中焊盘右击 */ SELECT_PAD = 'selectPad', /** 选中导线右击 */ SELECT_TRACK = 'selectTrack', /** 选中过孔右击 */ SELECT_VIA = 'selectVia', /** 选中飞线右击 */ SELECT_RATLINE = 'selectRatline', /** 选中 2D 线右击 */ SELECT_2D_LINE = 'select2DLine', /** 选中文本右击 */ SELECT_TEXT = 'selectText', /** 选中图片右击 */ SELECT_IMAGE = 'selectImage', /** 选中块（组合对象）右击 */ SELECT_BLEND = 'selectBlend', /** 布线过程中右击 */ DRAW_TRACK = 'drawTrack', /** 绘制铺铜过程中右击 */ DRAW_POLYGON = 'drawPolygon', /** 放置过孔过程中右击 */ DRAW_VIA = 'drawVia', /** 放置焊盘过程中右击 */ DRAW_PAD = 'drawPad', /** 编辑铺铜控制点过程中右击 */ MODIFY_POLYGON = 'modifyPolygon', }"
	],
	"TSYS_RightClickMenuItemIcon": [
		"type TSYS_RightClickMenuItemIcon = { /** 图标来源：EDA 内置图标 */ type: 'builtin'; /** 内置图标名称 */ name: string; } | { /** 图标来源：调用方传入的图标数据 */ type: 'dataUrl'; /** 图标数据，需为 `data:` 开头的 URL */ dataUrl: string; };"
	],
	"TSYS_RightClickMenuItemAction": [
		"type TSYS_RightClickMenuItemAction = { /** 动作来源：扩展命令 */ type: 'extensionCommand'; /** 扩展入口文件中导出的方法名 */ registerFn: string; } | { /** 动作来源：EDA 内部命令 */ type: 'builtinCommand'; /** EDA 内部命令名 */ command: string; /** 命令参数，随命令一同传递（PCB/原理图域支持；EDA 框架域即 sys_RightClickMenu 的底部面板暂不传递） */ args?: Record<string, any>; };"
	],
	"ISYS_RightClickMenuItem": [
		"interface ISYS_RightClickMenuItem { /** 菜单项 ID，同一菜单内不可重复 */ id: string; /** 菜单项标题 */ title?: string; /** * 菜单项图标 * * @deprecated since EDA v5 请使用 {@link ISYS_RightClickMenuItem.iconConfig} 替代 */ icon?: string; /** * 注册方法名称（需要在扩展入口文件导出该方法） * * @deprecated since EDA v5 请使用 {@link ISYS_RightClickMenuItem.action} 替代 */ registerFn?: string; /** 子菜单项，`null` 代表分隔符 */ menuItems?: Array<ISYS_RightClickMenuItem | null>; /** * 菜单项图标，支持 EDA 内置图标与调用方传入的图标 * * @remarks ADD since EDA v5 */ iconConfig?: TSYS_RightClickMenuItemIcon; /** * 菜单项被点击后执行的动作，支持扩展命令与 EDA 内部命令 * * @remarks ADD since EDA v5 */ action?: TSYS_RightClickMenuItemAction; /** * 菜单项是否可用，`false` 时置灰不可点击，缺省为可用 * * @remarks ADD since EDA v5 */ enabled?: boolean; /** * 菜单项是否显示勾选标记，缺省为不显示 * * @remarks ADD since EDA v5 */ checked?: boolean; /** * 菜单项是否可见，`false` 时隐藏，缺省为可见 * * @remarks ADD since EDA v5 */ visible?: boolean; /** * 菜单项右侧显示的快捷键文案，仅作展示，不会真正注册快捷键（PCB/原理图域支持；EDA 框架域即 sys_RightClickMenu 的底部面板暂不支持展示） * * @remarks ADD since EDA v5 */ hotkeyText?: string; /** * 点击后是否保持菜单打开，缺省为点击后关闭 * * @remarks ADD since EDA v5 */ keepMenuOpen?: boolean; }"
	],
	"ISYS_RightClickMenuItemPosition": [
		"interface ISYS_RightClickMenuItemPosition { /** * 插入方式 * * - `start`：插到菜单最前面 * - `end`：插到菜单最后面 * - `before`：插到指定菜单项之前 * - `after`：插到指定菜单项之后 * - `index`：插到指定下标处 */ mode: 'start' | 'end' | 'before' | 'after' | 'index'; /** 参照菜单项 ID，`mode` 为 `before`、`after` 时必填 */ referenceId?: string; /** 目标下标，`mode` 为 `index` 时必填，`0` 表示最前面 */ index?: number; }"
	],
	"EPCB_MouseEventType": [
		"enum EPCB_MouseEventType { /** 选中 */ SELECTED = 'selected', /** 取消选中 */ CLEAR_SELECTED = 'clearSelected', /** 移动 */ MOVE = 'move', }"
	],
	"EPCB_PrimitiveEventType": [
		"enum EPCB_PrimitiveEventType { /** 删除 */ DELETE = 'delete', /** 创建 */ CREATE = 'add', /** 属性变更 */ MODIFY = 'modify', }"
	],
	"EPCB_NetEventType": [
		"enum EPCB_NetEventType { /** 新增 */ ADD = 'add', /** 移除 */ REMOVE = 'remove', /** 选中（仅当选中整个网络时触发） */ SELECTED = 'selected', }"
	],
	"EPCB_LayerType": [
		"enum EPCB_LayerType { /** 信号层 */ SIGNAL = 'SIGNAL', /** 内电层 */ INTERNAL_ELECTRICAL = 'PLANE', /** 丝印层 */ SILKSCREEN = 'SILKSCREEN', /** 阻焊层 */ SOLDER_MASK = 'SOLDER_MASK', /** 锡膏（助焊）层 */ PASTE_MASK = 'PASTE_MASK', /** 装配层 */ ASSEMBLY = 'ASSEMBLY', /** 其它 */ OTHER = 'OTHER', /** 自定义层 */ CUSTOM = 'CUSTOM', }"
	],
	"EPCB_LayerStatus": [
		"enum EPCB_LayerStatus { /** 不使用 */ NOT_USED = 0, /** 使用并展示 */ SHOW = 1, /** 使用但不展示 */ HIDDEN = 2, }"
	],
	"IPCB_LayerItem": [
		"interface IPCB_LayerItem { /** 图层 ID */ id: EPCB_LayerId; /** 名称 */ name: string; /** 类型 */ type: EPCB_LayerType; /** 颜色（RGB HEX 格式） */ color: string; /** 透明度（%） */ transparency: number; /** 非激活颜色（RGB HEX 格式） */ inactiveColor: string; /** 非激活透明度（%） */ inactiveTransparency: number; /** 层状态 */ layerStatus: EPCB_LayerStatus; /** 是否锁定 */ locked: boolean; }"
	],
	"TPCB_LayersOfCustom": [
		"type TPCB_LayersOfCustom = EPCB_LayerId.CUSTOM_1 | EPCB_LayerId.CUSTOM_2 | EPCB_LayerId.CUSTOM_3 | EPCB_LayerId.CUSTOM_4 | EPCB_LayerId.CUSTOM_5 | EPCB_LayerId.CUSTOM_6 | EPCB_LayerId.CUSTOM_7 | EPCB_LayerId.CUSTOM_8 | EPCB_LayerId.CUSTOM_9 | EPCB_LayerId.CUSTOM_10 | EPCB_LayerId.CUSTOM_11 | EPCB_LayerId.CUSTOM_12 | EPCB_LayerId.CUSTOM_13 | EPCB_LayerId.CUSTOM_14 | EPCB_LayerId.CUSTOM_15 | EPCB_LayerId.CUSTOM_16 | EPCB_LayerId.CUSTOM_17 | EPCB_LayerId.CUSTOM_18 | EPCB_LayerId.CUSTOM_19 | EPCB_LayerId.CUSTOM_20 | EPCB_LayerId.CUSTOM_21 | EPCB_LayerId.CUSTOM_22 | EPCB_LayerId.CUSTOM_23 | EPCB_LayerId.CUSTOM_24 | EPCB_LayerId.CUSTOM_25 | EPCB_LayerId.CUSTOM_26 | EPCB_LayerId.CUSTOM_27 | EPCB_LayerId.CUSTOM_28 | EPCB_LayerId.CUSTOM_29 | EPCB_LayerId.CUSTOM_30;"
	],
	"TPCB_LayersInTheSelectable": [
		"type TPCB_LayersInTheSelectable = TPCB_LayersOfInner | TPCB_LayersOfCustom | EPCB_LayerId.TOP | EPCB_LayerId.TOP_SILKSCREEN | EPCB_LayerId.TOP_SOLDER_MASK | EPCB_LayerId.TOP_PASTE_MASK | EPCB_LayerId.TOP_ASSEMBLY | EPCB_LayerId.TOP_STIFFENER | EPCB_LayerId.BOTTOM | EPCB_LayerId.BOTTOM_SILKSCREEN | EPCB_LayerId.BOTTOM_SOLDER_MASK | EPCB_LayerId.BOTTOM_PASTE_MASK | EPCB_LayerId.BOTTOM_ASSEMBLY | EPCB_LayerId.BOTTOM_STIFFENER | EPCB_LayerId.BOARD_OUTLINE | EPCB_LayerId.MULTI | EPCB_LayerId.DOCUMENT | EPCB_LayerId.MECHANICAL | EPCB_LayerId.DRILL_DRAWING | EPCB_LayerId.RATLINE | EPCB_LayerId.COMPONENT_SHAPE | EPCB_LayerId.COMPONENT_MARKING | EPCB_LayerId.PIN_SOLDERING | EPCB_LayerId.PIN_FLOATING | EPCB_LayerId.SHELL_3D_OUTLINE | EPCB_LayerId.SHELL_3D_TOP | EPCB_LayerId.SHELL_3D_BOTTOM;"
	],
	"TPCB_NumberOfCopperLayers": [
		"type TPCB_NumberOfCopperLayers = 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20 | 22 | 24 | 26 | 28 | 30 | 32;"
	],
	"EPCB_LayerColorConfiguration": [
		"enum EPCB_LayerColorConfiguration { /** 嘉立创 EDA */ JLCEDA = 1, /** EasyEDA */ EASYEDA = 1, /** Altium Designer */ ALTIUM_DESIGNER = 2, /** PADS */ PADS = 3, /** KiCAD */ KICAD = 4, }"
	],
	"EPCB_PcbPlateType": [
		"enum EPCB_PcbPlateType { /** 普通板材 */ NORMAL = 1, /** FPC 软板 */ FPC = 2, }"
	],
	"TPCB_LayerTypesOfInnerLayer": [
		"type TPCB_LayerTypesOfInnerLayer = EPCB_LayerType.SIGNAL | EPCB_LayerType.INTERNAL_ELECTRICAL;"
	],
	"EPCB_InactiveLayerDisplayMode": [
		"enum EPCB_InactiveLayerDisplayMode { /** 正常亮度 */ NORMAL_BRIGHTNESS = 0, /** 置灰 */ TURN_GRAY = 1, /** 隐藏 */ HIDE = 2, }"
	],
	"IPCB_PhysicalStackingConfiguration": [
		"interface IPCB_PhysicalStackingConfiguration { /** 物理叠层配置名称 */ name: string; /** 叠层列表 */ list: Array<Record<string, unknown>>; /** 总叠层数 */ layerCount: number; }"
	],
	"IPCB_SubstratePhysicalProperties": [
		"interface IPCB_SubstratePhysicalProperties { /** 铜箔层数 */ numberOfLayers: TPCB_NumberOfCopperLayers; /** 基板材料 */ substrateMaterial: 'Common' | 'FPC Flexible'; }"
	],
	"IPCB_StackupLayer": [
		"interface IPCB_StackupLayer { /** 图层 ID */ layerId: number; /** 图层名称 */ layerName: string; /** 图层类型 */ layerType: string; /** 层类别 */ kind: 'copper' | 'dielectric' | 'other'; /** 材料 */ material: string; /** 厚度 */ thickness: number; /** 介电常数 */ permittivity: number; /** 介质损耗角正切 */ lossTangent: number; /** 是否保留孤岛 */ isKeepIsland: boolean; /** 叠层顺序（从顶层到底层递增） */ zIndex: number; }"
	],
	"IPCB_Stackup": [
		"interface IPCB_Stackup { /** 叠层列表，按 `zIndex` 从顶层到底层排列 */ layers: Array<IPCB_StackupLayer>; /** 板厚合计 */ totalThickness: number; /** 长度单位 */ unit: string; }"
	],
	"IPCB_BomPropertiesTableColumns": [
		"interface IPCB_BomPropertiesTableColumns { /** 属性 */ property: string; /** 显示名称 */ title?: string; /** 排序规则 */ sort?: null | 'asc' | 'desc'; /** 是否分组 */ group?: null | 'Yes' | 'No'; /** 排列权重（大权重优先在 BOM 的左侧） */ orderWeight?: number; }"
	],
	"ESYS_NetlistType": [
		"enum ESYS_NetlistType { /** Allegro */ ALLEGRO = 'Allegro', /** PADS */ PADS = 'PADS', /** Protel 2 */ PROTEL2 = 'Protel2', /** 嘉立创 EDA 专业版 */ JLCEDA_PRO = 'JLCEDA', /** EasyEDA Pro Edition */ EASYEDA_PRO = 'EasyEDA', /** Altium Designer */ ALTIUM_DESIGNER = 'Protel2', /** 数字化工业软件联盟 */ DISA = 'DISA', /** 数字化工业软件联盟仿真 */ DISA_SIMULATION = 'DSNET', }"
	],
	"EPCB_PdfOutputMethod": [
		"enum EPCB_PdfOutputMethod { /** 单个多页 PDF */ MULTI_PAGE_PDF = 'paged', /** 多个单页 PDF（将会输出包含所有分解图层 PDF 文件的压缩包） */ MULTIPLE_SINGLE_PAGE_PDF = 'separated', /** 单个单页 PDF（将会输出包含每层一个 PDF 文件的压缩包） */ SINGLE_PAGE_PDF = 'merged', }"
	],
	"TPCB_PolygonSourceArray": [
		"type TPCB_PolygonSourceArray = Array<'L' | 'ARC' | 'CARC' | 'C' | 'R' | 'CIRCLE' | number>;"
	],
	"IPCB_DiscretizeOptions": [
		"interface IPCB_DiscretizeOptions { /** * 弦高容差，即弧/曲线被弦（相邻离散点连线）近似时允许的最大偏差 * * @remarks 容差越小，离散点越密集，对曲线近似越精确；单位与多边形坐标一致 */ tolerance?: number; }"
	],
	"IPCB_DiscretizedPoint": [
		"interface IPCB_DiscretizedPoint { /** X 坐标 */ x: number; /** Y 坐标 */ y: number; }"
	],
	"IPCB_NetInfo": [
		"interface IPCB_NetInfo { /** 网络名称 */ net: string; /** 颜色 */ color: { r: number; g: number; b: number; alpha: number } | null; /** 长度 */ length: number; }"
	],
	"IPCB_BBox": [
		"interface IPCB_BBox { /** 左边界 X 坐标 */ left: number; /** 右边界 X 坐标 */ right: number; /** 上边界 Y 坐标 */ top: number; /** 下边界 Y 坐标 */ bottom: number; }"
	],
	"IPCB_FindPrimitivesOptions": [
		"interface IPCB_FindPrimitivesOptions { /** 包围盒过滤 */ bbox?: IPCB_BBox; /** 图层 ID 过滤 */ layers?: Array<number>; /** 图元类型过滤 */ types?: Array<EPCB_PrimitiveType>; /** 网络名称过滤 */ net?: string; /** 锁定状态过滤 */ locked?: boolean; /** 分页游标 */ cursor?: string; /** 单页数量上限，默认 `200` */ limit?: number; }"
	],
	"IPCB_PrimitiveSummary": [
		"interface IPCB_PrimitiveSummary { /** 图元 ID */ primitiveId: string; /** 图元类型 */ type: EPCB_PrimitiveType; /** 图层 ID */ layerId: number; /** 网络名称 */ net: string; /** 包围盒 */ bbox: IPCB_BBox; /** 是否锁定 */ locked: boolean; /** 所属器件 ID */ componentId?: string; /** 所属器件位号 */ designator?: string; }"
	],
	"IPCB_PrimitiveAPI": [
		"interface IPCB_PrimitiveAPI { create: (...args: any[]) => IPCB_Primitive | undefined | Promise<IPCB_Primitive> | Promise<IPCB_Primitive | undefined>; delete: (primitiveIds: string | any | Array<string> | Array<any>) => boolean | Promise<boolean>; modify: (primitiveId: string | any, ...args: any[]) => IPCB_Primitive | undefined | Promise<IPCB_Primitive> | Promise<IPCB_Primitive | undefined>; get: { (primitiveIds: string): IPCB_Primitive | undefined | Promise<IPCB_Primitive | undefined>; (primitiveIds: Array<string>): Array<IPCB_Primitive> | Promise<Array<IPCB_Primitive>> }; getAllPrimitiveId: (...args: any[]) => Array<string> | Promise<Array<string>>; getAll: (...args: any[]) => Array<IPCB_Primitive> | Promise<Array<IPCB_Primitive>>; }"
	],
	"TPCB_LayersOfLine": [
		"type TPCB_LayersOfLine = TPCB_LayersOfCopper | TPCB_LayersOfCustom | EPCB_LayerId.TOP_SILKSCREEN | EPCB_LayerId.TOP_SOLDER_MASK | EPCB_LayerId.TOP_PASTE_MASK | EPCB_LayerId.TOP_ASSEMBLY | EPCB_LayerId.BOTTOM_SILKSCREEN | EPCB_LayerId.BOTTOM_SOLDER_MASK | EPCB_LayerId.BOTTOM_PASTE_MASK | EPCB_LayerId.BOTTOM_ASSEMBLY | EPCB_LayerId.BOARD_OUTLINE | EPCB_LayerId.DOCUMENT | EPCB_LayerId.MECHANICAL | EPCB_LayerId.DRILL_DRAWING;"
	],
	"EPCB_PrimitiveArcInteractiveMode": [
		"enum EPCB_PrimitiveArcInteractiveMode { /** 两点圆弧交互 */ TWO_POINT_ARC = 1, /** 中心圆弧交互 */ CENTER_ARC = 2, }"
	],
	"EPCB_PrimitiveViaType": [
		"enum EPCB_PrimitiveViaType { /** 通孔 */ VIA = 0, /** 盲埋孔 */ BLIND = 1, /** 缝合孔 */ SUTURE = 2, }"
	],
	"IPCB_PrimitiveSolderMaskAndPasteMaskExpansion": [
		"interface IPCB_PrimitiveSolderMaskAndPasteMaskExpansion { /** 顶层阻焊扩展 */ topSolderMask?: number; /** 底层阻焊扩展 */ bottomSolderMask?: number; /** 顶层助焊扩展 */ topPasteMask?: number; /** 底层助焊扩展 */ bottomPasteMask?: number; }"
	],
	"TPCB_LayersOfImage": [
		"type TPCB_LayersOfImage = TPCB_LayersOfCopper | TPCB_LayersOfCustom | EPCB_LayerId.TOP_SILKSCREEN | EPCB_LayerId.TOP_SOLDER_MASK | EPCB_LayerId.TOP_ASSEMBLY | EPCB_LayerId.BOTTOM_SILKSCREEN | EPCB_LayerId.BOTTOM_SOLDER_MASK | EPCB_LayerId.BOTTOM_ASSEMBLY | EPCB_LayerId.DOCUMENT | EPCB_LayerId.MECHANICAL | EPCB_LayerId.DRILL_DRAWING;"
	],
	"EPCB_PrimitiveStringAlignMode": [
		"enum EPCB_PrimitiveStringAlignMode { /** 左上 */ LEFT_TOP = 1, /** 左中 */ LEFT_MIDDLE = 2, /** 左下 */ LEFT_BOTTOM = 3, /** 中上 */ CENTER_TOP = 4, /** 中心 */ CENTER = 5, /** 中下 */ CENTER_BOTTOM = 6, /** 右上 */ RIGHT_TOP = 7, /** 右中 */ RIGHT_MIDDLE = 8, /** 右下 */ RIGHT_BOTTOM = 9, }"
	],
	"TPCB_LayersOfComponent": [
		"type TPCB_LayersOfComponent = EPCB_LayerId.TOP | EPCB_LayerId.BOTTOM;"
	],
	"TPCB_LayersOfPad": [
		"type TPCB_LayersOfPad = EPCB_LayerId.TOP | EPCB_LayerId.BOTTOM | EPCB_LayerId.MULTI;"
	],
	"EPCB_PrimitivePadShapeType": [
		"enum EPCB_PrimitivePadShapeType { /** 圆形 */ ELLIPSE = 'ELLIPSE', /** 长圆形 */ OBLONG = 'OVAL', /** 矩形 */ RECTANGLE = 'RECT', /** 正多边形 */ REGULAR_POLYGON = 'NGON', /** 折线复杂多边形 */ POLYLINE_COMPLEX_POLYGON = 'POLYGON', }"
	],
	"TPCB_PrimitivePadShape": [
		"type TPCB_PrimitivePadShape = [EPCB_PrimitivePadShapeType.ELLIPSE | EPCB_PrimitivePadShapeType.OBLONG | EPCB_PrimitivePadShapeType.REGULAR_POLYGON, number, number] | [EPCB_PrimitivePadShapeType.RECTANGLE, number, number, number] | [EPCB_PrimitivePadShapeType.POLYLINE_COMPLEX_POLYGON, TPCB_PolygonSourceArray | Array<TPCB_PolygonSourceArray>];"
	],
	"EPCB_PrimitivePadHoleType": [
		"enum EPCB_PrimitivePadHoleType { /** 圆形 */ ROUND = 'ROUND', /** 矩形（暂未开发） */ RECTANGLE = 'RECT', /** 插槽 */ SLOT = 'SLOT', }"
	],
	"TPCB_PrimitivePadHole": [
		"type TPCB_PrimitivePadHole = [EPCB_PrimitivePadHoleType.ROUND, number] | [EPCB_PrimitivePadHoleType.SLOT, number, number];"
	],
	"EPCB_PrimitivePadType": [
		"enum EPCB_PrimitivePadType { /** 焊盘 */ NORMAL = 0, /** 测试点 */ TEST = 1, /** 标识点 */ MARK_POINT = 2, }"
	],
	"TPCB_PrimitiveSpecialPadShape": [
		"type TPCB_PrimitiveSpecialPadShape = Array<[number, number, TPCB_PrimitivePadShape]>;"
	],
	"EPCB_PrimitivePadHeatWeldingConnectionMethod": [
		"enum EPCB_PrimitivePadHeatWeldingConnectionMethod { /** 发散 */ DIVERGENT = 'Divergent', /** 直连 */ DIRECT_CONNECTED = 'Direct-connected', /** 无连接 */ NON_CONNECTED = 'Non-connected', }"
	],
	"IPCB_PrimitivePadHeatWelding": [
		"interface IPCB_PrimitivePadHeatWelding { /** 连接方式 */ connectionMethod: EPCB_PrimitivePadHeatWeldingConnectionMethod; /** 发散间距 */ divergenceSpacing?: number; /** 发散线宽 */ divergenceLineWidth?: number; /** 发散角度 */ divergenceAngle?: number; }"
	],
	"TPCB_LayersOfFill": [
		"type TPCB_LayersOfFill = TPCB_LayersOfCopper | TPCB_LayersOfCustom | EPCB_LayerId.TOP_SILKSCREEN | EPCB_LayerId.TOP_SOLDER_MASK | EPCB_LayerId.TOP_PASTE_MASK | EPCB_LayerId.TOP_ASSEMBLY | EPCB_LayerId.BOTTOM_SILKSCREEN | EPCB_LayerId.BOTTOM_SOLDER_MASK | EPCB_LayerId.BOTTOM_PASTE_MASK | EPCB_LayerId.BOTTOM_ASSEMBLY | EPCB_LayerId.DOCUMENT | EPCB_LayerId.MECHANICAL | EPCB_LayerId.MULTI;"
	],
	"EPCB_PrimitiveFillMode": [
		"enum EPCB_PrimitiveFillMode { /** 实心填充 */ SOLID = 0, /** 网格填充 */ MESH = 1, /** 内电层填充 */ INNER_ELECTRICAL_LAYER = 2, }"
	],
	"EPCB_PrimitivePourFillMethod": [
		"enum EPCB_PrimitivePourFillMethod { /** 45 度网格 */ GRID45 = '45grid', /** 90 度网格 */ GRID = '90grid', /** 实心填充 */ SOLID = 'solid', }"
	],
	"IPCB_PrimitivePouredPourFill": [
		"interface IPCB_PrimitivePouredPourFill { /** 复杂多边形 */ path: IPCB_ComplexPolygon; /** 线宽 */ lineWidth: number; /** 是否填充 */ fill: boolean; /** ID */ id: string; }"
	],
	"TPCB_LayersOfRegion": [
		"type TPCB_LayersOfRegion = TPCB_LayersOfCopper | EPCB_LayerId.MULTI;"
	],
	"EPCB_PrimitiveRegionRuleType": [
		"enum EPCB_PrimitiveRegionRuleType { /** 禁止元件 */ NO_COMPONENTS = 2, /** 禁止布线 */ NO_WIRES = 5, /** 禁止填充 */ NO_FILLS = 6, /** 禁止覆铜 */ NO_POURS = 7, /** 禁止内电层 */ NO_INNER_ELECTRICAL_LAYERS = 8, /** 约束区域 */ FOLLOW_REGION_RULE = 9, }"
	],
	"EPCB_PrimitiveDimensionType": [
		"enum EPCB_PrimitiveDimensionType { /** 半径 */ RADIUS = 'Radius Dimension', /** 长度 */ LENGTH = 'Length Dimension', /** 角度 */ ANGLE = 'Protractor Dimension', }"
	],
	"TPCB_PrimitiveDimensionCoordinateSet": [
		"type TPCB_PrimitiveDimensionCoordinateSet = [number, number, number, number, number, number] | [number, number, number, number, number, number, number, number];"
	],
	"TPCB_LayersOfDimension": [
		"type TPCB_LayersOfDimension = TPCB_LayersOfCustom | EPCB_LayerId.TOP_SILKSCREEN | EPCB_LayerId.BOTTOM_SILKSCREEN | EPCB_LayerId.DOCUMENT | EPCB_LayerId.MECHANICAL;"
	],
	"TPCB_LayersOfObject": [
		"type TPCB_LayersOfObject = EPCB_LayerId.TOP_SILKSCREEN | EPCB_LayerId.BOTTOM_SILKSCREEN | EPCB_LayerId.DOCUMENT;"
	],
	"IPCB_RayTracerBackgroundConfig": [
		"interface IPCB_RayTracerBackgroundConfig { /** 是否使用纯色背景 */ useColor?: boolean; /** 强度 */ intensity?: number; /** HDR 贴图名 */ texture?: string; /** 背景颜色 */ color?: string; /** 旋转角度 */ rotation?: number; /** 是否隐藏 */ hide?: boolean; /** 隐藏时的颜色 */ hideColor?: string; }"
	],
	"IPCB_RayTracerRendererConfig": [
		"interface IPCB_RayTracerRendererConfig { /** 最大光线反弹次数 */ maxRayBounces?: number; /** 最大采样数 */ rendererMaxSample?: number; /** 是否启用降噪 */ rendererEnableDenoise?: boolean; /** 显示设备 */ displayDevice?: string; /** 视图变换 */ viewTransform?: string; /** LUT 文件名 */ lutName?: string; }"
	],
	"IPCB_RayTracerLightConfig": [
		"interface IPCB_RayTracerLightConfig { /** 颜色 */ color?: string; /** 功率 */ power?: number; /** 尺寸 */ size?: { width?: number; height?: number }; /** 位置 */ position?: { x?: number; y?: number; z?: number }; /** 旋转 */ rotate?: { x?: number; y?: number; z?: number }; /** 是否归一化 */ normalize?: boolean; /** 光线可见性-漫反射 */ rayVisibilityDiffuse?: boolean; /** 光线可见性-光泽 */ rayVisibilityGlossy?: boolean; /** 是否投射阴影 */ castShadow?: boolean; /** 渲染时隐藏 */ hideRender?: boolean; /** 相机可见 */ cameraVisible?: boolean; /** 扩散角 */ spread?: number; /** 颜色贴图名 */ colorMap?: string; /** 光源贴图文件 */ file?: File; }"
	],
	"IPCB_RayTracerTexture": [
		"interface IPCB_RayTracerTexture { /** 贴图名 */ name?: string; /** 缩放 */ scale?: number; }"
	],
	"IPCB_RayTracerMaterialConfig": [
		"interface IPCB_RayTracerMaterialConfig { /** 材质 ID */ materialId?: string; /** 基础色 */ color?: string; /** 基础色贴图 */ colorTexture?: IPCB_RayTracerTexture; /** 金属度 */ metallic?: number; /** 金属度贴图 */ metallicTexture?: IPCB_RayTracerTexture; /** 粗糙度 */ roughness?: number; /** 粗糙度贴图 */ roughnessTexture?: IPCB_RayTracerTexture; /** 法线强度 */ normalIntensity?: number; /** 法线贴图 */ normalTexture?: IPCB_RayTracerTexture; /** 折射率 */ ior?: number; /** 折射等级 */ iorLevel?: number; /** 清漆强度 */ clearcoatIntensity?: number; /** 清漆着色 */ clearcoatTintColor?: string; /** 清漆折射率 */ clearcoatIor?: number; /** 清漆粗糙度 */ clearcoatRoughness?: number; /** 基础色贴图文件 */ colorTextureFile?: File; /** 金属度贴图文件 */ metallicTextureFile?: File; /** 粗糙度贴图文件 */ roughnessTextureFile?: File; /** 法线贴图文件 */ normalTextureFile?: File; }"
	],
	"IPCB_RayTracerPcbMaterialConfig": [
		"interface IPCB_RayTracerPcbMaterialConfig { /** 基板材质 */ substrate?: string; /** 阻焊材质 */ solder?: string; /** 喷镀材质 */ spray?: string; /** 上一次基板材质（用于替换） */ lastSubstrate?: string; /** 上一次阻焊材质 */ lastSolder?: string; /** 上一次喷镀材质 */ lastSpray?: string; }"
	],
	"IPCB_RayTracerRenderConfigurations": [
		"interface IPCB_RayTracerRenderConfigurations { /** 附加资源文件（背景 HDR / 渲染器 LUT） */ file?: File; /** 背景配置 */ background?: IPCB_RayTracerBackgroundConfig; /** 渲染器配置 */ renderer?: IPCB_RayTracerRendererConfig; /** 光源配置，按光源名索引 */ light?: Record<string, IPCB_RayTracerLightConfig>; /** 选中材质配置 */ materialConfig?: IPCB_RayTracerMaterialConfig; /** PCB 材质配置 */ pcbMaterialConfig?: IPCB_RayTracerPcbMaterialConfig; }"
	],
	"IPCB_RayTracerSceneElementTransform": [
		"interface IPCB_RayTracerSceneElementTransform { /** 位置 */ position: { x: number; y: number; z: number }; /** 旋转（角度） */ rotation: { x: number; y: number; z: number }; /** 缩放 */ scale: number; }"
	],
	"IPCB_RayTracerSceneElement": [
		"interface IPCB_RayTracerSceneElement { /** 元素 ID */ id: string; /** 元素名称 */ name: string; /** 变换参数 */ transform: IPCB_RayTracerSceneElementTransform; }"
	],
	"IPNL_CombinationItem": [
		"interface IPNL_CombinationItem { /** 组合 ID */ combinationId: string; /** 组合展示 ID（编辑器左侧组合树中显示的编号），可能为空 */ displayId?: string; /** 组合名称 */ name: string; /** 父组合 ID，顶层组合为 `null` */ parentCombinationId: string | null; /** 直接属于该组合的图元 ID 数组 */ elementIds: Array<string>; /** 直接属于该组合的子组合 ID 数组 */ combinationIds: Array<string>; /** 是否可见 */ visible: boolean; /** 是否锁定 */ locked: boolean; }"
	],
	"IPNL_CombinationModifyProperty": [
		"interface IPNL_CombinationModifyProperty { /** 组合名称 */ name?: string; /** 父组合 ID，传 `null` 表示移动到顶层 */ parentCombinationId?: string | null; /** 要加入组合的图元 ID 数组 */ addElementIds?: Array<string>; /** 要从组合中移除的图元 ID 数组 */ removeElementIds?: Array<string>; /** 要加入组合的子组合 ID 数组 */ addCombinationIds?: Array<string>; /** 要从组合中移除的子组合 ID 数组 */ removeCombinationIds?: Array<string>; /** 是否可见 */ visible?: boolean; /** 是否锁定 */ locked?: boolean; }"
	],
	"IPNL_CombinationTreeNode": [
		"interface IPNL_CombinationTreeNode { /** 组合 ID */ combinationId: string; /** 组合展示 ID，可能为空 */ displayId?: string; /** 组合名称 */ name: string; /** 是否可见 */ visible: boolean; /** 是否锁定 */ locked: boolean; /** 直接属于该组合的图元 ID 数组 */ elementIds: Array<string>; /** 子组合节点数组 */ children: Array<IPNL_CombinationTreeNode>; }"
	],
	"EPNL_PrimitiveType": [
		"enum EPNL_PrimitiveType { /** 矩形 */ RECT = 'Rect', /** 椭圆 */ ELLIPSE = 'Ellipse', /** 圆弧 */ ARC = 'Arc', /** 复合路径（对应 `CmdKey.group`，折线、多边形、带曲线的复合路径都是它） */ PATH = 'Path', /** 文本 */ TEXT = 'Text', /** 图像 */ IMAGE = 'Image', /** 尺寸标注 */ DIMENSION = 'Dimension', /** 辅助线 */ AUXILIARY_LINE = 'AuxiliaryLine', /** 辅助点 */ AUXILIARY_POINT = 'AuxiliaryPoint', /** 组合 */ COMBINATION = 'Combination', }"
	],
	"IPNL_Primitive": [
		"interface IPNL_Primitive { getState_PrimitiveType: () => EPNL_PrimitiveType; getState_PrimitiveId: () => string; create: () => IPNL_Primitive | Promise<IPNL_Primitive>; toAsync: () => IPNL_Primitive; toSync: () => IPNL_Primitive; isAsync: () => boolean; reset: () => IPNL_Primitive | Promise<IPNL_Primitive>; done: () => IPNL_Primitive | Promise<IPNL_Primitive>; }"
	],
	"EPNL_Material": [
		"enum EPNL_Material { /** 亚克力 */ ACRYLIC = 'acrylic', /** PVC */ PVC = 'PVC', }"
	],
	"EPNL_CoverColor": [
		"enum EPNL_CoverColor { /** 白底 */ WHITE = 'white', /** 黑底 */ BLACK = 'black', }"
	],
	"EPNL_PrintSide": [
		"enum EPNL_PrintSide { /** 正面打印 */ TOP = 'Top Side', /** 背面打印 */ BOTTOM = 'Bottom Side', }"
	],
	"IPNL_DocumentInfo": [
		"interface IPNL_DocumentInfo { /** 文档类型（面板 / 面板库） */ docType: number; /** 面板名称 */ name: string; /** 标题 */ title: string; /** 描述 */ desc: string; /** 宽度（带单位字符串，如 '393mm'） */ width: string; /** 高度（带单位字符串，如 '579mm'） */ height: string; /** 材质 */ material: EPNL_Material; /** 厚度（带单位字符串，随材质取值不同） */ thickness: string; /** 表面工艺 */ craft: string; /** 遮盖颜色 */ coverColor: EPNL_CoverColor; /** 打印面 */ print: EPNL_PrintSide; }"
	],
	"EPNL_SelectionMode": [
		"enum EPNL_SelectionMode { /** 普通框选（默认）；业务 `SelectionMode.normal` 取值为空字符串 */ NORMAL = 'normal', /** 连续选择：每次点击在已有选中集上累加 */ CONTINUOUS = 'continuousSelection', /** 完全框在矩形内的图元才选中 */ RECTANGLE_INSIDE = 'rectangleInside', /** 与矩形相交的图元都选中（框外算） */ RECTANGLE_OUTSIDE = 'rectangleOutside', /** 完全框在多边形内的图元才选中 */ POLYGON_INSIDE = 'polygonInside', /** 与多边形相交的图元都选中 */ POLYGON_OUTSIDE = 'polygonOutside', /** 与框选线接触即选中 */ LINE_TOUCHED = 'lineTouched', }"
	],
	"IPNL_DocumentStatus": [
		"interface IPNL_DocumentStatus { /** 是否可撤销 */ canUndo: boolean; /** 是否可重做 */ canRedo: boolean; /** * 是否可粘贴 * */ canPaste: boolean; /** 是否可剪切 */ canCut: boolean; /** 是否可复制 */ canCopy: boolean; /** 是否可旋转 */ canRotate: boolean; /** 是否可镜像 */ canFlip: boolean; /** 是否可对齐（选中两个及以上时为 true，与等距、对齐栅格同口径） */ canAlign: boolean; /** 是否可阵列（完全无选中时为 false，有选中即可阵列） */ canEditArray: boolean; /** 当前缩放比例 */ zoom: number; /** 当前框选模式 */ selectionMode: EPNL_SelectionMode; /** 当前选中图元数量 */ selectedCount: number; /** 当前选中组合数量 */ selectedCombinationCount: number; /** 是否正在编辑路径 */ isEditingPath: boolean; /** 是否正在拖拽 */ isDragging: boolean; /** 是否处于待粘贴状态（已切到粘贴工具、等待落点；粘贴已经执行时为 false） */ isPasting: boolean; /** 是否处于待放置库器件状态（已切到放置工具、等待落点） */ isLibPlacing: boolean; /** 网格是否可见 */ visibleGrid: boolean; /** 是否启用网格吸附（与网格是否可见相互独立） */ snapGrid: boolean; /** 焦点是否在画布上 */ isFocusOnCanvas: boolean; }"
	],
	"EPNL_GridType": [
		"enum EPNL_GridType { /** 不显示栅格 */ NONE = 'not', /** 点阵栅格 */ DOT = 'dot', /** 线阵栅格 */ LINE = 'line', }"
	],
	"IPNL_GridSetting": [
		"interface IPNL_GridSetting { /** 栅格间距（px） */ size: number; /** 栅格类型 */ type: EPNL_GridType; /** 栅格是否显示 */ visible: boolean; /** 绘制时是否吸附到栅格 */ snap: boolean; }"
	],
	"IPNL_FilterItem": [
		"interface IPNL_FilterItem { /** 过滤项标识，勾选状态按它记录，切换方案不变 */ key: string; /** 界面上显示的名字 */ title: string; /** 眼睛开关：这类对象在画布上是否显示 */ visible?: boolean; /** 勾选框：框选、点选时这类对象能否被选中 */ checked?: boolean; }"
	],
	"IPNL_FilterGroup": [
		"interface IPNL_FilterGroup { /** 分组名，如按对象状态分组、按图元类型分组 */ title: string; /** 本组「全部」项的标识，勾选它等于整组一起开关 */ allKey: string; /** 本组包含的过滤项 */ items: Array<IPNL_FilterItem>; }"
	],
	"IPNL_FilterConfiguration": [
		"interface IPNL_FilterConfiguration { /** 方案名称（应用时按名称匹配） */ name: string; /** 方案包含的分组 */ groups: Array<IPNL_FilterGroup>; }"
	],
	"IPNL_DrcCheckResult": [
		"interface IPNL_DrcCheckResult { /** 致命错误数量 */ fatalErrorCount: number; /** 错误数量 */ errorCount: number; /** 警告数量 */ warnCount: number; /** 提示数量 */ infoCount: number; }"
	],
	"EPNL_AlignType": [
		"enum EPNL_AlignType { /** 左对齐 */ LEFT = 'alignLeft', /** 右对齐 */ RIGHT = 'alignRight', /** 顶部对齐 */ TOP = 'alignTop', /** 底部对齐 */ BOTTOM = 'alignBottom', /** 水平居中 */ HORIZONTAL_CENTER = 'alignHorizontalCenter', /** 垂直居中 */ VERTICAL_CENTER = 'alignVerticalCenter', /** 水平等距 */ HORIZONTAL_EQUIDISTANT = 'alignHorizontalEquidistant', /** 垂直等距 */ VERTICAL_EQUIDISTANT = 'alignVerticalEquidistant', /** 左侧边缘等距 */ LEFT_SIDE_EDGE_EQUIDISTANT = 'alignLeftSideEdgeEquidistant', /** 顶部边缘等距 */ TOP_SIDE_EDGE_EQUIDISTANT = 'alignTopSideEdgeEquidistant', /** 对齐网格 */ GRID = 'alignGrid', }"
	],
	"EPNL_BooleanOperationType": [
		"enum EPNL_BooleanOperationType { /** 交集 */ INTERSECTION = 'boolIntersection', /** 差集 */ SUBTRACTION = 'boolSubtraction', /** 并集 */ AGGREGATE = 'boolAggregate', /** 互斥 */ EXCLUSIVE = 'boolExclusive', }"
	],
	"EPNL_ExpandShapeType": [
		"enum EPNL_ExpandShapeType { /** 向内收缩 */ EXPAND_IN = 'expandIn', /** 向外扩展 */ EXPAND_OUT = 'expandOut', /** 按比例缩放 */ SCALE = 'scale', }"
	],
	"EPNL_LayerId": [
		"enum EPNL_LayerId { /** 图页-边界层：画布材质外框（板框外的材料范围），不是工艺层，不参与图层的可见性 / 锁定工艺语义 */ BOUNDARY = -1, /** 打印层（UV 打印图案） */ PRINT = 1, /** 遮盖控制层（白底 / 黑底） */ OPACITY = 2, /** 板框层（外形轮廓） */ BOARD = 3, /** 槽孔层 */ BOARD_HOLE = 4, /** 背胶挖切层 */ GLUE_HOLE = 5, /** 灯光仿真层 */ LIGHT = 6, /** 鼓包层（凸起结构，导出时自动生成外扩背胶线） */ BUN = 7, /** 辅助绘图层 */ ASSIST = 8, /** * 虚构的导出层：归入此层的图元都会被导出（用于输出文件时追加额外图元）， * 不是「应用到全部层」的操作语义，也不对用户绘制开放 */ APPLY_ALL = 99, }"
	],
	"IPNL_ExpandShapeOption": [
		"interface IPNL_ExpandShapeOption { /** 扩展方式 */ type: EPNL_ExpandShapeType; /** 扩展距离（px，向内收缩 / 向外扩展时使用）或缩放比例（按比例缩放时使用，1 表示原尺寸） */ value: number; /** 结果图元落到的图层，不传沿用原图层 */ targetLayer?: EPNL_LayerId; /** 是否删除原图元，不传为保留 */ deleteOriginal?: boolean; }"
	],
	"EPNL_EventType": [
		"enum EPNL_EventType { /** 选中集变化 */ SELECTION_CHANGE = 'selectionChange', /** 文档保存 */ DOCUMENT_SAVE = 'documentSave', /** 图层状态变化 */ LAYER_CHANGE = 'layerChange', /** 绘制结束 */ DRAW_END = 'drawEnd', }"
	],
	"IPNL_EventPayload": [
		"interface IPNL_EventPayload { /** 事件类型 */ type: EPNL_EventType; /** 相关图元 ID：选中变化事件为本次选中集合，绘制结束事件为新增图元，其余事件不携带 */ primitiveIds?: Array<string>; /** 相关图层：图层状态变化事件携带被改变的图层，其余事件不携带 */ layer?: EPNL_LayerId; }"
	],
	"EPNL_MouseEventType": [
		"enum EPNL_MouseEventType { /** 选中图元 */ SELECTED = 'selected', /** 取消选中 */ CLEAR_SELECTED = 'clearSelected', /** 鼠标移动 */ MOVE = 'move', }"
	],
	"IPNL_MouseEventPayload": [
		"interface IPNL_MouseEventPayload { /** 命中的图元 ID，鼠标不在任何图元上时为 `undefined` */ primitiveId?: string; /** 命中图元的类型，未命中时为 `undefined` */ primitiveType?: EPNL_PrimitiveType; /** 鼠标画布坐标 X（px） */ x: number; /** 鼠标画布坐标 Y（px，向上为正） */ y: number; }"
	],
	"EPNL_PrimitiveEventType": [
		"enum EPNL_PrimitiveEventType { /** 新增图元 */ CREATE = 'add', /** 图元属性变更 */ MODIFY = 'modify', /** 删除图元 */ DELETE = 'delete', }"
	],
	"IPNL_PrimitiveEventPayload": [
		"interface IPNL_PrimitiveEventPayload { /** 本次操作涉及的图元 ID 数组 */ primitiveIds: Array<string>; /** 各图元对应的类型，与 `primitiveIds` 同下标一一对应 */ primitiveTypes: Array<EPNL_PrimitiveType>; }"
	],
	"IPNL_ImportLayerInfo": [
		"interface IPNL_ImportLayerInfo { /** DXF 文件里的图层名 */ dxfLayerName: string; /** 该图层下的图形数量 */ shapeCount: number; }"
	],
	"IPNL_ImportLayerOption": [
		"interface IPNL_ImportLayerOption { /** DXF 文件里的图层名，取自 DXF 本身 */ dxfLayerName: string; /** 目标面板图层 */ layerId: EPNL_LayerId; /** 是否可见 */ visible: boolean; }"
	],
	"EPNL_PrintScope": [
		"enum EPNL_PrintScope { /** 同时参与打印与遮盖 */ PRINT_AND_COVER = 1, /** 仅参与打印 */ PRINT = 2, /** 仅参与遮盖 */ COVER = 3, }"
	],
	"IPNL_PrimitiveCommonState": [
		"interface IPNL_PrimitiveCommonState { /** 图元名称 */ name: string; /** 图层 ID；允许的图层随图元类型受白名单限制，见 `PNL_Layer` 类注释 */ layer?: EPNL_LayerId; /** 是否生效（`false` 时不参与导出与生产，画布上可能仍然可见；与 `visible` 是两个独立开关） */ hide: boolean; /** 是否可见 */ visible: boolean; /** 旋转角度（度，逆时针为正），图元围绕参考点逆时针旋转，参考点保持不动 */ rotation: number; /** 是否锁定 */ primitiveLock: boolean; /** 层级，数值越大越靠前 */ zIndex?: number; /** 打印范围（打印 / 遮盖作用域） */ scope: EPNL_PrintScope; /** 不透明度（0 - 1） */ opacity: number; /** 是否遮盖 */ cover: boolean; /** 是否白底 */ isWhiteBackground: boolean; /** 打印透明度（0 - 1） */ transparencyPrint: number; /** 白底透明度（0 - 1） */ transparencyWhite: number; /** 描边样式编号 */ strokeStyle?: number; /** 是否显示描边 */ displayStroke?: boolean; /** 是否显示填充 */ displayFill?: boolean; }"
	],
	"IPNL_LayerItem": [
		"interface IPNL_LayerItem { /** 图层 ID */ id: EPNL_LayerId; /** 图层名称（与编辑器图层面板一致） */ name: string; /** 是否可见 */ visible: boolean; /** 是否锁定 */ locked: boolean; }"
	],
	"EPNL_LayerMode": [
		"enum EPNL_LayerMode { /** 固定方案（按工艺环节预设） */ FIXED = 'fixed', /** 自定义方案（用户自行保存） */ CUSTOM = 'custom', }"
	],
	"EPNL_LayerFixedScheme": [
		"enum EPNL_LayerFixedScheme { /** 默认方案 */ DEFAULT = 'default', /** 编辑板框 */ EDIT_BOARD = 'editBoard', /** 编辑打印 */ EDIT_PRINT = 'editPrint', /** 编辑遮盖 */ EDIT_OPACITY = 'editOpacity', /** 编辑背胶 */ EDIT_GLUE = 'editGlue', /** 编辑灯光仿真 */ EDIT_SIMULATION_LIGHT = 'editSimulationLight', }"
	],
	"IPNL_LayerSchemeOption": [
		"interface IPNL_LayerSchemeOption { /** 图层 ID，取值见图层枚举 */ id: number; /** 图层显示名 */ name: string; /** 这一层是否为当前激活层 */ actived?: boolean; /** 这一层是否锁定 */ locked?: boolean; /** 这一层是否可见 */ visible: boolean; /** 业务侧的背景选择器标识，目前协议里有字段但没有生产者，读出来一般为 `undefined` */ backgroundSelector?: string; }"
	],
	"IPNL_LayerScheme": [
		"interface IPNL_LayerScheme { /** 方案模式 */ mode: EPNL_LayerMode; /** 方案名称 */ name: string; /** 方案标识（固定方案枚举，或自定义方案名称） */ label: EPNL_LayerFixedScheme | string; /** 各图层状态 */ options: Array<IPNL_LayerSchemeOption>; }"
	],
	"IPNL_PrimitiveAPI": [
		"interface IPNL_PrimitiveAPI { create: (...args: any[]) => IPNL_Primitive | undefined | Promise<IPNL_Primitive> | Promise<IPNL_Primitive | undefined>; delete: (primitiveIds: string | any | Array<string> | Array<any>) => boolean | Promise<boolean>; modify: (primitiveId: string | any, ...args: any[]) => IPNL_Primitive | undefined | Promise<IPNL_Primitive> | Promise<IPNL_Primitive | undefined>; get: { (primitiveIds: string): IPNL_Primitive | undefined | Promise<IPNL_Primitive | undefined>; (primitiveIds: Array<string>): Array<IPNL_Primitive> | Promise<Array<IPNL_Primitive>> }; getAllPrimitiveId: (...args: any[]) => Array<string> | Promise<Array<string>>; getAll: (...args: any[]) => Array<IPNL_Primitive> | Promise<Array<IPNL_Primitive>>; }"
	],
	"IPNL_RectangleCreateParameters": [
		"interface IPNL_RectangleCreateParameters { /** 参考点 X 坐标（缺省参考点为左下角，rotation=0 时即包围盒左下角） */ x: number; /** 参考点 Y 坐标（笛卡尔向上为正；rotation=0 时即包围盒左下角 Y） */ y: number; /** 宽度 */ width: number; /** 高度 */ height: number; /** 圆角 X 半径，不传为直角 */ rx?: number; /** 圆角 Y 半径，不传为直角 */ ry?: number; /** 目标图层，不传落在当前绘制层 */ layer?: EPNL_LayerId; /** 描边颜色，不传用编辑器默认样式 */ strokeColor?: string; /** 填充颜色，不传用编辑器默认样式 */ fillColor?: string; /** 描边宽度，不传用编辑器默认样式 */ strokeWidth?: number; /** 旋转角度（度，绕 x / y 参考点逆时针为正），不传为 0 */ rotation?: number; /** 是否锁定，不传为不锁定 */ primitiveLock?: boolean; }"
	],
	"IPNL_RectangleData": [
		"interface IPNL_RectangleData { primitiveId: string; x: number; y: number; width: number; height: number; rx: number; ry: number; layer: number; strokeColor?: string; fillColor?: string; strokeWidth?: number; rotation: number; primitiveLock: boolean; }"
	],
	"IPNL_EllipseCreateParameters": [
		"interface IPNL_EllipseCreateParameters { /** 椭圆心 X 坐标 */ centerX: number; /** 椭圆心 Y 坐标（笛卡尔向上为正） */ centerY: number; /** X 轴半径（px） */ radiusX: number; /** Y 轴半径（px），与 radiusX 相等即为正圆 */ radiusY: number; /** 目标图层，不传落在当前绘制层 */ layer?: EPNL_LayerId; /** 描边颜色，不传用编辑器默认样式 */ strokeColor?: string; /** 填充颜色，不传用编辑器默认样式 */ fillColor?: string; /** 描边宽度，不传用编辑器默认样式 */ strokeWidth?: number; /** 旋转角度（度，绕椭圆心逆时针为正），不传为 0 */ rotation?: number; /** 是否锁定，不传为不锁定 */ primitiveLock?: boolean; }"
	],
	"IPNL_EllipseData": [
		"interface IPNL_EllipseData { primitiveId: string; centerX: number; centerY: number; radiusX: number; radiusY: number; layer: number; strokeColor?: string; fillColor?: string; strokeWidth?: number; rotation: number; primitiveLock: boolean; }"
	],
	"EPNL_ArcLarge": [
		"enum EPNL_ArcLarge { /** 劣弧（小于 180 度） */ SMALL = 0, /** 优弧（大于 180 度） */ LARGE = 1, }"
	],
	"EPNL_ArcSweep": [
		"enum EPNL_ArcSweep { /** 逆时针 */ CCW = 0, /** 顺时针 */ CW = 1, }"
	],
	"EPNL_ArcType": [
		"enum EPNL_ArcType { /** 圆心式：以圆心、半径与起止角确定，数据层仍以起点 / 终点 / 半径表达 */ CENTER = 1, /** 两点式：以起点、终点与半径确定 */ TWO_POINT = 2, }"
	],
	"EPNL_TextHAlign": [
		"enum EPNL_TextHAlign { /** 左对齐 */ LEFT = 0, /** 水平居中 */ CENTER = 1, /** 右对齐 */ RIGHT = 2, }"
	],
	"EPNL_TextVAlign": [
		"enum EPNL_TextVAlign { /** 顶部对齐 */ TOP = 0, /** 垂直居中 */ MIDDLE = 1, /** 底部对齐 */ BOTTOM = 2, }"
	],
	"EPNL_PrimitiveDimensionType": [
		"enum EPNL_PrimitiveDimensionType { /** 长度标注 */ LENGTH = 'Length', /** 角度标注 */ ANGLE = 'Angle', /** 半径标注 */ RADIUS = 'Radius', /** 智能尺寸（长度 / 角度 / 半径之外的手工标注） */ SMART = 'Smart', }"
	],
	"EPNL_PrimitiveDimensionDirection": [
		"enum EPNL_PrimitiveDimensionDirection { /** 沿 X 轴测量 */ X = 'x', /** 沿 Y 轴测量 */ Y = 'y', /** 同时测量 X / Y 方向 */ XY = 'xy', }"
	],
	"IPNL_PrimitiveDimensionLengthCoordinateSet": [
		"interface IPNL_PrimitiveDimensionLengthCoordinateSet { /** 起点 X 坐标（px） */ startX: number; /** 起点 Y 坐标（px，向上为正） */ startY: number; /** 终点 X 坐标（px） */ endX: number; /** 终点 Y 坐标（px，向上为正） */ endY: number; /** 起点测量点 X 坐标（px），不传由编辑器按默认偏移计算 */ measureStartX?: number; /** 起点测量点 Y 坐标（px，向上为正），不传由编辑器按默认偏移计算 */ measureStartY?: number; /** 终点测量点 X 坐标（px），不传由编辑器按默认偏移计算 */ measureEndX?: number; /** 终点测量点 Y 坐标（px，向上为正），不传由编辑器按默认偏移计算 */ measureEndY?: number; /** 测量方向，不传由编辑器按起点 / 终点推断 */ direction?: EPNL_PrimitiveDimensionDirection; /** 旋转角度（度，逆时针为正），不传为 0 */ rotation?: number; }"
	],
	"IPNL_PrimitiveDimensionAngleCoordinateSet": [
		"interface IPNL_PrimitiveDimensionAngleCoordinateSet { /** 第一条边上的点 X 坐标（px） */ firstEdgeX: number; /** 第一条边上的点 Y 坐标（px，向上为正） */ firstEdgeY: number; /** 第二条边上的点 X 坐标（px） */ secondEdgeX: number; /** 第二条边上的点 Y 坐标（px，向上为正） */ secondEdgeY: number; /** 角点 X 坐标（px） */ angleX: number; /** 角点 Y 坐标（px，向上为正） */ angleY: number; /** 标注文字位置 X 坐标（px） */ textX: number; /** 标注文字位置 Y 坐标（px，向上为正） */ textY: number; /** 旋转角度（度，逆时针为正），不传为 0 */ rotation?: number; }"
	],
	"IPNL_PrimitiveDimensionRadiusCoordinateSet": [
		"interface IPNL_PrimitiveDimensionRadiusCoordinateSet { /** 箭头落点 X 坐标（px），须落在被标注的椭圆 / 圆弧上 */ headX: number; /** 箭头落点 Y 坐标（px，向上为正） */ headY: number; /** 引线外端 X 坐标（px），只决定引线长度与朝向 */ tailX: number; /** 引线外端 Y 坐标（px，向上为正） */ tailY: number; /** 标注文字位置 X 坐标（px） */ textX: number; /** 标注文字位置 Y 坐标（px，向上为正） */ textY: number; /** 被标注的椭圆 / 圆弧图元 ID，标注值取自该图元 */ ellipseId: string; /** 旋转角度（度，逆时针为正），不传为 0 */ rotation?: number; }"
	],
	"IPNL_PrimitiveDimensionNode": [
		"interface IPNL_PrimitiveDimensionNode { /** 被标注图元 ID */ primitiveId: string; /** 落点在源图元点集中的索引 */ index: number; /** 图元上的落点 X 坐标（px） */ primitivePointX: number; /** 图元上的落点 Y 坐标（px，向上为正） */ primitivePointY: number; /** 标注引线点 X 坐标（px） */ otherPointX: number; /** 标注引线点 Y 坐标（px，向上为正） */ otherPointY: number; }"
	],
	"EPNL_PrimitiveDimensionCategory": [
		"enum EPNL_PrimitiveDimensionCategory { /** 注释类标注 */ ANNOTATION = 'Annotation', /** 约束类标注 */ CONSTRAINT = 'Constraint', }"
	],
	"IPNL_PrimitiveDimensionSmartCoordinateSet": [
		"interface IPNL_PrimitiveDimensionSmartCoordinateSet { /** 起点节点 */ start: IPNL_PrimitiveDimensionNode; /** 终点节点 */ end: IPNL_PrimitiveDimensionNode; /** 测量方向 */ direction: EPNL_PrimitiveDimensionDirection; /** 标注类别 */ category: EPNL_PrimitiveDimensionCategory; }"
	],
	"TPNL_PrimitiveDimensionCoordinateSet": [
		"type TPNL_PrimitiveDimensionCoordinateSet = IPNL_PrimitiveDimensionLengthCoordinateSet | IPNL_PrimitiveDimensionAngleCoordinateSet | IPNL_PrimitiveDimensionRadiusCoordinateSet | IPNL_PrimitiveDimensionSmartCoordinateSet;"
	],
	"EPNL_PrimitiveAuxiliaryLineOrientation": [
		"enum EPNL_PrimitiveAuxiliaryLineOrientation { /** 水平辅助线 */ HORIZONTAL = 'horizontal', /** 垂直辅助线 */ VERTICAL = 'vertical', }"
	],
	"ESCH_PrimitiveType": [
		"enum ESCH_PrimitiveType { /** 圆弧 */ ARC = 'Arc', /** 总线 */ BUS = 'Bus', /** 圆 */ CIRCLE = 'Circle', /** 器件 */ COMPONENT = 'Component', /** 器件引脚 */ COMPONENT_PIN = 'ComponentPin', /** 引脚 */ PIN = 'Pin', /** 多边形 */ POLYGON = 'Polygon', /** 矩形 */ RECTANGLE = 'Rectangle', /** 文本 */ TEXT = 'Text', /** 导线 */ WIRE = 'Wire', /** 二进制内嵌对象 */ OBJECT = 'Object', /** 三阶贝塞尔线条 */ BEZIER = 'Bezier', /** 椭圆 */ ELLIPSE = 'Ellipse', /** 属性 */ ATTRIBUTE = 'Attribute', /** 网络端口 */ GENERIC_PORT = 'GenericPort', }"
	],
	"ISCH_Primitive": [
		"interface ISCH_Primitive { getState_PrimitiveType: () => ESCH_PrimitiveType; getState_PrimitiveId: () => string; create: () => ISCH_Primitive | Promise<ISCH_Primitive>; toAsync: () => ISCH_Primitive; toSync: () => ISCH_Primitive; isAsync: () => boolean; reset: () => ISCH_Primitive | Promise<ISCH_Primitive>; done: () => ISCH_Primitive | Promise<ISCH_Primitive>; }"
	],
	"ISCH_SourceIdentity": [
		"interface ISCH_SourceIdentity { /** 工程 UUID */ projectId: string; /** 原理图名称，在工程内唯一 */ schematicName: string; /** 图页名称，在其所属原理图内唯一 */ pageName: string; /** * 分支 UUID * * @remarks 显式给出时优先；省略时回退当前激活工程的当前分支。 * v2 / 无分支工程请显式传 `''`（缺省与「无分支」在通道名上不可区分） */ branchUuid?: string; }"
	],
	"ISCH_SourceRegion": [
		"interface ISCH_SourceRegion { /** 区域最小 X 坐标 */ minX: number; /** 区域最小 Y 坐标 */ minY: number; /** 区域最大 X 坐标 */ maxX: number; /** 区域最大 Y 坐标 */ maxY: number; }"
	],
	"ESCH_SourceElementType": [
		"enum ESCH_SourceElementType { /** 器件 */ COMPONENT = 'Component', /** 导线 */ WIRE = 'Wire', /** 文本 */ TEXT = 'Text', /** 矩形 */ RECTANGLE = 'Rectangle', /** 圆形 */ CIRCLE = 'Circle', /** 圆弧 */ ARC = 'Arc', /** 多边形 */ POLYGON = 'Polygon', /** * 网络标签 * * @remarks 覆盖悬浮标签（源码 key 为 `_NETLABEL_`）与导线 / 总线上的网络名（源码 key 为 `NET`） */ NET_LABEL = 'NetLabel', /** * 网络符号 * * @remarks 仅覆盖网络标识（源码类型 `NETFLAG`），不包含网络端口（`NETPORT`） */ NET_FLAG = 'NetFlag', }"
	],
	"ISCH_DocumentGetElementsInRegionOptions": [
		"interface ISCH_DocumentGetElementsInRegionOptions extends ISCH_SourceIdentity { /** 查询区域 */ region: ISCH_SourceRegion; /** 需要查询的元素类型集合，省略时返回全部 9 类可查询元素 */ types?: Array<ESCH_SourceElementType>; }"
	],
	"ISCH_DocumentRegionGeometry": [
		"interface ISCH_DocumentRegionGeometry { /** 矩形 X 坐标（仅矩形携带） */ x?: number; /** 矩形 Y 坐标（仅矩形携带） */ y?: number; /** 矩形宽度（仅矩形携带） */ width?: number; /** 矩形高度（仅矩形携带） */ height?: number; /** 圆心 X 坐标（仅圆形携带） */ cx?: number; /** 圆心 Y 坐标（仅圆形携带） */ cy?: number; /** 半径（仅圆形携带） */ radius?: number; /** 点序列（仅圆弧与多边形携带） */ points?: Array<Array<number>>; }"
	],
	"ISCH_DocumentRegionElement": [
		"interface ISCH_DocumentRegionElement { /** 图元 ID */ primitiveId: string; /** 元素类型 */ type: ESCH_SourceElementType; /** 位号（仅器件元素携带） */ designator?: string; /** 锚点 X 坐标（器件、网络符号、网络标签携带） */ x?: number; /** 锚点 Y 坐标（器件、网络符号、网络标签携带） */ y?: number; /** 旋转角度（器件、网络符号、网络标签携带） */ rotation?: number; /** 是否镜像（器件、网络符号携带） */ mirror?: boolean; /** * 网络名称（导线、网络标签、网络符号携带） * * - 导线：工程 AST 的组级规范名（AST 未就绪时退回导线组保存的网络名），可能包含跨页前缀 / I/N 显示改写； * - 网络标签：该标签自身的源码原值（保留 `~...~` 上划线标记），与所属导线的组级名可能不同； * - 网络符号：`Name` 优先，空时回退 `Global Net Name`。 * * 需要导线的组级规范名时，用挂在导线上的 NetLabel 的 `parentId` 关联对应的 `Wire` 条目。 */ net?: string; /** 折线点序列（仅导线元素携带） */ line?: Array<Array<number>>; /** 文本内容（文本、网络标签携带） */ text?: string; /** 图形几何（仅矩形、圆形、圆弧、多边形元素携带） */ geometry?: ISCH_DocumentRegionGeometry; /** 父图元 ID（仅挂在导线 / 总线上的网络标签携带，值为所属导线组 ID；悬浮标签省略该字段） */ parentId?: string; }"
	],
	"ISCH_DocumentRenderRegionOptions": [
		"interface ISCH_DocumentRenderRegionOptions extends ISCH_SourceIdentity { /** 渲染区域 */ region: ISCH_SourceRegion; /** 渲染宽度，省略时由内部按区域尺寸决定分辨率 */ width?: number; /** 输出格式，支持 `png` / `svg` */ format?: string; }"
	],
	"ISCH_DrcErrorPrimitive": [
		"interface ISCH_DrcErrorPrimitive { /** 图元名字（引脚号 / 网络名 / 器件名，依规则而定） */ name?: string; /** 位号，如 `R1` */ designator?: string; /** 图元 ID（可用于画布跳转定位） */ primitiveId: string; /** 所在图页 ID */ sheet?: string; }"
	],
	"ISCH_DrcError": [
		"interface ISCH_DrcError { /** 错误级别 */ type: 'fatalError' | 'error' | 'warn'; /** 触发规则 key，如 `IN-IN`、`OUT-OUT` */ rule: string; /** 涉及的图元 */ primitives: Array<ISCH_DrcErrorPrimitive>; /** 涉及网络（若有） */ net?: string; }"
	],
	"ESCH_RightClickMenuTarget": [
		"enum ESCH_RightClickMenuTarget { /** 空白画布右击 */ CANVAS = 'canvas', /** 器件符号右击 */ SYMBOL = 'symbol', /** 复用模块符号右击 */ BLOCK_SYMBOL = 'blockSymbol', /** 引脚右击 */ PIN = 'pin', /** 导线右击 */ WIRE = 'wire', /** 总线右击 */ BUS = 'bus', /** 总线分支右击 */ BUS_ENTRY = 'busEntry', /** 网络标签右击 */ NET_LABEL = 'netLabel', /** 网络端口右击 */ NET_PORT = 'netPort', /** 网络标识（电源 / 地等）右击 */ NET_FLAG = 'netFlag', /** 非连接标识右击 */ NO_CONNECT = 'noConnect', /** 跨页连接器右击 */ OFF_PAGE_CONNECTOR = 'offPageConnector', /** 差分对标识右击 */ DIFF_PAIRS_FLAG = 'diffPairsFlag', /** 短线标识右击 */ SHORT_SYMBOL = 'shortSymbol', /** 线束连接器右击 */ HARNESS_CONNECTOR = 'harnessConnector', /** 线束入口右击 */ HARNESS_ENTRY = 'harnessEntry', /** 信号线束右击 */ SIGNAL_HARNESS = 'signalHarness', /** 文本右击 */ TEXT = 'text', /** 图元名称属性右击 */ NAME = 'name', /** 图元普通属性右击 */ PROPERTY = 'property', /** 表格右击 */ TABLE = 'table', /** 表格单元格右击 */ TABLE_CELL = 'tableCell', /** 控制点右击 */ CONTROL_DOT = 'controlDot', /** 其它图元（多边形、折线、圆弧、矩形、圆形等）右击 */ OTHERS = 'others', }"
	],
	"ESCH_MouseEventType": [
		"enum ESCH_MouseEventType { /** 选中 */ SELECTED = 'selected', /** 取消选中 */ CLEAR_SELECTED = 'clearSelected', }"
	],
	"ESCH_PrimitiveEventType": [
		"enum ESCH_PrimitiveEventType { /** 删除 */ DELETE = 'delete', /** 创建 */ CREATE = 'create', /** 移动 */ MOVE = 'move', /** 属性变更（除位置外的属性变更） */ CHANGE = 'change', }"
	],
	"ESCH_DynamicSimulationEnginePullEventType": [
		"enum ESCH_DynamicSimulationEnginePullEventType { /** 开始动态仿真会话 */ SESSION_START = 'SESSION_START', /** 暂停 */ SESSION_PAUSE = 'SESSION_PAUSE', /** 恢复 */ SESSION_RESUME = 'SESSION_RESUME', /** 停止并释放资源 */ SESSION_STOP = 'SESSION_STOP', /** 查询动态仿真状态 */ SESSION_STATE_QUERY = 'SESSION_STATE_QUERY', /** 设置速度 */ SPEED_SET = 'SPEED_SET', /** 更新元件属性 */ COMPONENT_UPDATE = 'COMPONENT_UPDATE', }"
	],
	"ESCH_SpiceSimulationEnginePullEventType": [
		"enum ESCH_SpiceSimulationEnginePullEventType { /** 仿真网表 */ SIMULATE_NETLIST = 'SIMULATE_NETLIST', /** 验证网表 */ VALIDATE_NETLIST = 'VALIDATE_NETLIST', }"
	],
	"ESCH_SimulationNetlistType": [
		"enum ESCH_SimulationNetlistType { /** Ngspice */ NGSPICE = 'Ngspice', }"
	],
	"ISCH_ExportPngResolution": [
		"interface ISCH_ExportPngResolution { /** 输出图片宽度（像素），最大 4096 */ width?: number; /** 输出图片高度（像素），最大 4096 */ height?: number; }"
	],
	"ESCH_ExportDocumentFileType": [
		"enum ESCH_ExportDocumentFileType { /** PDF 文档 */ PDF = 'PDF', /** PNG 位图 */ PNG = 'PNG', /** SVG 矢量图 */ SVG = 'SVG', }"
	],
	"ISCH_WireInfo": [
		"interface ISCH_WireInfo { /** 导线名称 */ name: string; /** ID */ id: string; /** 全局网络名 */ globalNetName: string; /** 原理图图页名称 */ pageName: string; /** 原理图图页 UUID */ pageUuid: string; }"
	],
	"ISCH_NetInfo": [
		"interface ISCH_NetInfo { /** 网络名称 */ net: string; /** 导线 */ wires: Array<ISCH_WireInfo>; }"
	],
	"ISCH_ProjectNetInfo": [
		"interface ISCH_ProjectNetInfo { /** 原理图名称 */ schematicName: string; /** 原理图 UUID */ schematicUuid: string; /** 板子名称 */ boardName: string; /** 网络 */ nets: Array<ISCH_NetInfo>; }"
	],
	"IRawSchematic": [
		"interface IRawSchematic { title: string; displayTitle: string; board: string; }"
	],
	"IRawWire": [
		"interface IRawWire { wirePath: string; net: string; netName: string[]; nlNet: string; path: string; }"
	],
	"IRawNet": [
		"interface IRawNet { nlNet: string; designatorPinName: string | null; wires: Array<IRawWire>; }"
	],
	"IRawPureSchematic": [
		"interface IRawPureSchematic { sheets: { [uuid: string]: { uuid: string; title: string; displayTitle: string; zIndex: number } }; nlNetWires: Array<IRawNet>; }"
	],
	"ISCH_PrimitiveAPI": [
		"interface ISCH_PrimitiveAPI { create: (...args: any[]) => ISCH_Primitive | undefined | Promise<ISCH_Primitive> | Promise<ISCH_Primitive | undefined>; delete: (primitiveIds: string | any | Array<string> | Array<any>) => boolean | Promise<boolean>; modify: (primitiveId: string | any, ...args: any[]) => ISCH_Primitive | undefined | Promise<ISCH_Primitive> | Promise<ISCH_Primitive | undefined>; get: { (primitiveIds: string): ISCH_Primitive | undefined | Promise<ISCH_Primitive | undefined>; (primitiveIds: Array<string>): Array<ISCH_Primitive> | Promise<Array<ISCH_Primitive>> }; getAllPrimitiveId: (...args: any[]) => Array<string> | Promise<Array<string>>; getAll: (...args: any[]) => Array<ISCH_Primitive> | Promise<Array<ISCH_Primitive>>; }"
	],
	"ESCH_PrimitiveLineType": [
		"enum ESCH_PrimitiveLineType { /** 实线 */ SOLID = 0, /** 短划线 */ DASHED = 1, /** 点线 */ DOTTED = 2, /** 点划线 */ DOT_DASHED = 3, }"
	],
	"ESCH_PrimitiveTextAlignMode": [
		"enum ESCH_PrimitiveTextAlignMode { /** 左上 */ LEFT_TOP = 1, /** 左中 */ LEFT_MIDDLE = 2, /** 左下 */ LEFT_BOTTOM = 3, /** 中上 */ CENTER_TOP = 4, /** 中心 */ CENTER = 5, /** 中下 */ CENTER_BOTTOM = 6, /** 右上 */ RIGHT_TOP = 7, /** 右中 */ RIGHT_MIDDLE = 8, /** 右下 */ RIGHT_BOTTOM = 9, }"
	],
	"ESCH_PrimitiveFillStyle": [
		"enum ESCH_PrimitiveFillStyle { /** 无 */ NONE = 'None', /** 实心 */ SOLID = 'Solid', /** 网格 */ GRID = 'Grid', /** 横线 */ HORIZONTAL_LINE = 'Horizontal Line', /** 竖线 */ VERTICAL_LINE = 'Vertical Line', /** 菱形网格 */ RHOMBIC_GRID = 'Rhombic Grid', /** 左斜线 */ LEFT_SLASH_LINE = 'Left Slash Line', /** 右斜线 */ RIGHT_SLASH_LINE = 'Right Slash Line', }"
	],
	"ESCH_PrimitiveComponentType": [
		"enum ESCH_PrimitiveComponentType { /** 元件符号 */ COMPONENT = 'part', /** 图纸 */ DRAWING = 'sheet', /** 网络标识 */ NET_FLAG = 'netflag', /** 网络端口 */ NET_PORT = 'netport', /** 无电气标识 */ NON_ELECTRICAL_FLAG = 'nonElectrical_symbol', /** 短接标识 */ SHORT_CIRCUIT_FLAG = 'short_symbol', /** 跨页连接标识 */ OFF_PAGE_CONNECTOR = 'offPageConnector', /** 差分对标识 */ DIFFERENTIAL_PAIRS_FLAG = 'diffPairsFlag', /** 复用模块符号 */ CBB_SYMBOL = 'block_symbol', }"
	],
	"ESCH_PrimitivePinShape": [
		"enum ESCH_PrimitivePinShape { /** 无 */ NONE = 'None', /** 反向 */ INVERTED = 'Inverted', /** 时钟 */ CLOCK = 'Clock', /** 反向时钟 */ INVERTED_CLOCK = 'Inverted Clock', }"
	],
	"NetportDeviceName": [
		"enum NetportDeviceName { IN = 'Netport-IN', OUT = 'Netport-OUT', BI = 'Netport-BI', Power = 'Netport-Power', OpenEmitter = 'Netport-Open-Emitter', OpenCollector = 'Netport-Open-Collector', Passive = 'Netport-Passive', HIZ = 'Netport-HIZ', Terminator = 'Netport-Terminator', Ground = 'Netport-Ground', Undefined = 'Netport-Undefined', }"
	],
	"SchToolBarDeviceName": [
		"enum SchToolBarDeviceName { VCC = 'Power-VCC', V5 = 'Power-5V', GND = 'Ground-GND', PGND = 'Ground-PGND', AGND = 'Ground-AGND', IN = 'Netport-IN', OUT = 'Netport-OUT', BI = 'Netport-BI', OFF_PAGE_CONNECTOR_IN = 'Off-Page-Connector-In', OFF_PAGE_CONNECTOR_OUT = 'Off-Page-Connector-Out', OFF_PAGE_CONNECTOR_BI = 'Off-Page-Connector-BI', DIFF_PAIRS_FLAG = 'Differential-Pairs-Flag', SHORT = 'Short-Symbol', RESISTOR = 'Res_0603', CAPACITOR = 'CAP_0603', INDUCTOR = 'L_0603', DIODE = '1N4007', TEST_POINT = 'Test-Point', PROBE_I = '电流探针', PROBE_V = '电压探针', PROBE_L = '逻辑探针', FOUR_CHANNEL_OSCILLOSCOPE = '四通道示波器', MULTIMETER = '万用表', }"
	],
	"ESCH_PrimitiveGenericPortIoType": [
		"enum ESCH_PrimitiveGenericPortIoType { /** 未指定 */ UNSPECIFIED = 'unspecified', /** 输入 */ INPUT = 'input', /** 输出 */ OUTPUT = 'output', /** 双向 */ BIDIRECTIONAL = 'bidirectional', }"
	],
	"ESCH_PrimitiveGenericPortStrokeStyle": [
		"enum ESCH_PrimitiveGenericPortStrokeStyle { /** 实线 */ SOLID = 'solid', /** 虚线 */ DASHED = 'dashed', /** 点线 */ DOTTED = 'dotted', /** 点划线 */ DOT_DASHED = 'dotdashed', }"
	],
	"ESCH_PrimitiveGenericPortTextAlign": [
		"enum ESCH_PrimitiveGenericPortTextAlign { /** 左对齐 */ LEFT = 'left', /** 居中 */ CENTER = 'center', /** 右对齐 */ RIGHT = 'right', }"
	],
	"ISCH_PrimitiveGenericPortProps": [
		"interface ISCH_PrimitiveGenericPortProps { x?: number; y?: number; value?: string; rotation?: number; width?: number | null; height?: number | null; ioType?: ESCH_PrimitiveGenericPortIoType | null; harnessType?: string | null; strokeWidth?: number | null; strokeStyle?: ESCH_PrimitiveGenericPortStrokeStyle | null; strokeColor?: string | null; fillColor?: string | null; fontColor?: string | null; fontFamily?: string | null; fontSize?: number | null; textAlign?: ESCH_PrimitiveGenericPortTextAlign | null; }"
	],
	"ISCH_PrimitiveGenericPortData": [
		"type ISCH_PrimitiveGenericPortData = ISCH_PrimitiveGenericPortProps & Required<Pick<ISCH_PrimitiveGenericPortProps, 'x' | 'y' | 'value' | 'rotation'>> & { primitiveId: string };"
	],
	"ESCH_DynamicSimulationEnginePushEventType": [
		"enum ESCH_DynamicSimulationEnginePushEventType { /** 状态变化（RUNNING/PAUSED/STOPPED...） */ SESSION_STATE = 'SESSION_STATE', /** 实时数据帧（波形点/节点电压/内部量） */ STREAM_DATA = 'STREAM_DATA', /** 一次快照（可选，用于 UI 刷新） */ STREAM_SNAPSHOT = 'STREAM_SNAPSHOT', /** 实时日志 */ ENGINE_LOG = 'ENGINE_LOG', /** 错误 */ ENGINE_ERROR = 'ENGINE_ERROR', }"
	],
	"ESCH_SpiceSimulationEnginePushEventType": [
		"enum ESCH_SpiceSimulationEnginePushEventType { /** 仿真结果 */ SIMULATION_RESULT = 'SIMULATION_RESULT', /** 验证结果 */ VALIDATION_RESULT = 'VALIDATION_RESULT', /** 日志 */ LOG_RESULT = 'LOG_RESULT', /** 错误 */ ERROR_RESULT = 'ERROR_RESULT', }"
	],
	"ISCH_SourceDocumentFunctionGroup": [
		"interface ISCH_SourceDocumentFunctionGroup { /** 功能分组编号 */ groupId: string; /** 分组内成员图元 ID 列表 */ members: Array<string>; /** 分组涉及的网络名称列表 */ nets: Array<string>; }"
	],
	"ISCH_SourceDocumentTransformFunctionGroupOptions": [
		"interface ISCH_SourceDocumentTransformFunctionGroupOptions extends ISCH_SourceIdentity { /** 功能分组编号 */ groupId: string; /** X 方向平移量 */ dx?: number; /** Y 方向平移量 */ dy?: number; /** 旋转角度，必须为 `90` 的整数倍，否则返回 {@link ESCH_SourceErrorCode.PARAM_INVALID | PARAM_INVALID} */ rotation?: number; }"
	],
	"ISCH_SourceDocumentTransformFunctionGroupResult": [
		"interface ISCH_SourceDocumentTransformFunctionGroupResult { /** 功能分组编号 */ groupId: string; /** 移动的成员数量 */ movedCount: number; }"
	],
	"ISCH_SourceDocumentRemoveFunctionGroupOptions": [
		"interface ISCH_SourceDocumentRemoveFunctionGroupOptions extends ISCH_SourceIdentity { /** 功能分组编号 */ groupId: string; /** 是否连带删除走线，缺省为 `false` 即保留走线 */ withWires?: boolean; }"
	],
	"ISCH_SourceDocumentRemoveFunctionGroupResult": [
		"interface ISCH_SourceDocumentRemoveFunctionGroupResult { /** 功能分组编号 */ groupId: string; /** 删除的成员数量 */ removedCount: number; /** 连带删除的走线数量 */ removedWires: number; }"
	],
	"ISCH_SourceDrcViolation": [
		"interface ISCH_SourceDrcViolation { /** 违规规则名称，如 `UNCONNECTED_PIN` / `NEAR_BUT_NOT_CONNECTED` */ rule: string; /** 严重程度，如 `error` / `warning` */ severity: string; /** 违规描述 */ message: string; /** 涉及的图元与引脚 */ elements: Array<{ /** 图元 ID */ primitiveId: string; /** 引脚 ID（仅引脚相关违规携带） */ pinId?: string; }>; }"
	],
	"ISCH_SourceDrcCheckResult": [
		"interface ISCH_SourceDrcCheckResult { /** 是否通过检查 */ passed: boolean; /** 违规项列表 */ violations: Array<ISCH_SourceDrcViolation>; }"
	],
	"ISCH_SourcePrimitiveIdOptions": [
		"interface ISCH_SourcePrimitiveIdOptions extends ISCH_SourceIdentity { /** 图元 ID */ primitiveId: string; }"
	],
	"ISCH_SourceNetConnection": [
		"interface ISCH_SourceNetConnection { /** 图元 ID */ primitiveId: string; /** 位号（仅器件连接点携带） */ designator?: string; /** 引脚号（仅器件引脚连接点携带） */ pinNumber?: string; /** 连接点类型，如 `NetFlag`（仅网络符号连接点携带） */ type?: string; }"
	],
	"ISCH_SourceNetConnectionsResult": [
		"interface ISCH_SourceNetConnectionsResult { /** 网络名称，未接入网络时为 `null` */ net: string | null; /** 连接点列表 */ connections: Array<ISCH_SourceNetConnection>; }"
	],
	"ISCH_SourceNetlistGetNetlistInRegionOptions": [
		"interface ISCH_SourceNetlistGetNetlistInRegionOptions extends ISCH_SourceIdentity { /** 查询区域 */ region: ISCH_SourceRegion; }"
	],
	"ISCH_SourceNetlistNetPin": [
		"interface ISCH_SourceNetlistNetPin { /** 器件图元 ID */ primitiveId: string; /** 位号 */ designator: string; /** 引脚号 */ pinNumber: string; }"
	],
	"ISCH_SourceNetlistNetFlag": [
		"interface ISCH_SourceNetlistNetFlag { /** 网络符号图元 ID */ primitiveId: string; /** 网络符号类型 */ type: string; }"
	],
	"ISCH_SourceNetlistNet": [
		"interface ISCH_SourceNetlistNet { /** 网络名称 */ name: string; /** 网络内的连接引脚 */ pins: Array<ISCH_SourceNetlistNetPin>; /** 网络内的网络符号 */ netFlags: Array<ISCH_SourceNetlistNetFlag>; }"
	],
	"ISCH_SourceNetlistRegionResult": [
		"interface ISCH_SourceNetlistRegionResult { /** 网络列表 */ nets: Array<ISCH_SourceNetlistNet>; }"
	],
	"ISCH_SourcePinGetGeometryOptions": [
		"interface ISCH_SourcePinGetGeometryOptions extends ISCH_SourceIdentity { /** 器件图元 ID */ primitiveId: string; }"
	],
	"ESCH_SourcePinSide": [
		"enum ESCH_SourcePinSide { /** 从本体左侧引出 */ LEFT = 'left', /** 从本体右侧引出 */ RIGHT = 'right', /** 从本体上侧引出 */ TOP = 'top', /** 从本体下侧引出 */ BOTTOM = 'bottom', /** 无法判定（如引脚嵌套在图形内部） */ UNKNOWN = 'unknown', }"
	],
	"ISCH_SourcePinGeometryItem": [
		"interface ISCH_SourcePinGeometryItem { /** * 引脚 ID * * @remarks 形如 `<器件图元 ID>-<模板引脚 ID>`，与 {@link SCH_SourcePrimitiveComponent.get} 返回的 `pins[].pinId` 编码一致， * 可直接作为 {@link SCH_SourcePrimitiveWire.removePinWires} 的入参 */ pinId: string; /** 引脚号 */ pinNumber: string; /** 引脚名 */ pinName: string; /** * 连接点 X 坐标 * * @remarks 即导线应接入的位置，与 {@link SCH_SourcePrimitiveComponent.get} 返回的 `pins[].x` 一致 */ x: number; /** 连接点 Y 坐标 */ y: number; /** * 引脚所在边 * * @remarks 调用方据此决定引出线方向 */ side: ESCH_SourcePinSide; /** 引脚长度（从本体边缘到连接点） */ length: number; /** * 引脚电气方向 * * @remarks 与符号的 `Pin Type` 属性一一对应；无法判定时为 `Undefined` */ direction: ESCH_PrimitivePinType; /** * 引脚所属部件的本体包围盒（源数据坐标，已含该器件的旋转与镜像） * * @remarks 供避让、标签放置与引出线方向判断使用；不含引脚自身伸出部分 */ bodyBBox: { /** 左边界 X 坐标 */ minX: number; /** 下边界 Y 坐标 */ minY: number; /** 右边界 X 坐标 */ maxX: number; /** 上边界 Y 坐标 */ maxY: number; }; }"
	],
	"ISCH_SourcePinNoConnectOptions": [
		"interface ISCH_SourcePinNoConnectOptions extends ISCH_SourceIdentity { /** * 器件图元 ID * * @remarks * 用于兼容旧数据与辅助定位 * * `pinId` 已包含器件图元 ID，但部分历史 Source 数据与后端路径仍需 `primitiveId` 完成器件归属校验与回退查找 * * 新调用方应从器件查询结果同时传入二者，并保证 `primitiveId` 与 `pinId` 前缀一致 */ primitiveId: string; /** * 引脚 ID * * @remarks 格式为 `<器件图元 ID>-<模组内引脚 ID>`，直接使用 {@link SCH_SourcePrimitiveComponent.get} 返回的 `pins[].pinId` */ pinId: string; /** 是否设置非连接标记；缺省为 `true` */ noConnect?: boolean; }"
	],
	"ISCH_SourcePinNoConnectResult": [
		"interface ISCH_SourcePinNoConnectResult { /** 器件图元 ID */ primitiveId: string; /** 引脚 ID */ pinId: string; /** 当前非连接状态 */ noConnect: boolean; }"
	],
	"ISCH_SourcePrimitiveArcAddOptions": [
		"interface ISCH_SourcePrimitiveArcAddOptions extends ISCH_SourceIdentity { /** 圆弧起止点坐标组 */ points: Array<Array<number>>; /** 弧度弯曲程度 */ curve: number; }"
	],
	"ISCH_SourcePrimitiveResult": [
		"interface ISCH_SourcePrimitiveResult { /** 图元 ID */ primitiveId: string; }"
	],
	"ISCH_SourcePrimitiveAttributeAddNetLabelOptions": [
		"interface ISCH_SourcePrimitiveAttributeAddNetLabelOptions extends ISCH_SourceIdentity { /** 网络名称 */ net: string; /** 标签锚点 X 坐标 */ x: number; /** 标签锚点 Y 坐标 */ y: number; /** 旋转角度，缺省为 `0` */ rotation?: number; /** 是否镜像，缺省为 `false` */ mirror?: boolean; }"
	],
	"ISCH_SourcePrimitiveAttributeNetLabelResult": [
		"interface ISCH_SourcePrimitiveAttributeNetLabelResult { /** 网络标签图元 ID */ primitiveId: string; /** 网络名称 */ net: string; }"
	],
	"ISCH_SourcePrimitiveAttributeUpdateNetLabelOptions": [
		"interface ISCH_SourcePrimitiveAttributeUpdateNetLabelOptions extends ISCH_SourceIdentity { /** 网络标签图元 ID */ primitiveId: string; /** 网络名称 */ net?: string; /** 标签锚点 X 坐标 */ x?: number; /** 标签锚点 Y 坐标 */ y?: number; /** 旋转角度 */ rotation?: number; }"
	],
	"ISCH_SourcePrimitiveCircleAddOptions": [
		"interface ISCH_SourcePrimitiveCircleAddOptions extends ISCH_SourceIdentity { /** 圆心 X 坐标 */ x: number; /** 圆心 Y 坐标 */ y: number; /** 半径 */ radius: number; }"
	],
	"ISCH_SourcePrimitiveComponentAddOptions": [
		"interface ISCH_SourcePrimitiveComponentAddOptions extends ISCH_SourceIdentity { /** 器件所属库 UUID */ libraryUuid: string; /** 器件名称，在库内唯一 */ name: string; /** 器件锚点 X 坐标 */ x: number; /** 器件锚点 Y 坐标 */ y: number; /** 位号，省略则由内部按现有规则分配 */ designator?: string; /** 旋转角度，缺省为 `0` */ rotation?: number; /** 是否镜像，缺省为 `false` */ mirror?: boolean; /** 多 Part 器件的部件标识 */ subPartName?: string; /** 业务属性键值表，整表覆盖式写入 */ properties?: { [key: string]: string }; }"
	],
	"ISCH_SourcePrimitiveComponentAddResult": [
		"interface ISCH_SourcePrimitiveComponentAddResult extends ISCH_SourcePrimitiveResult { /** 位号 */ designator: string; }"
	],
	"ESCH_SourcePrimitiveComponentNetFlagType": [
		"enum ESCH_SourcePrimitiveComponentNetFlagType { /** 电源符号（如 VCC；`rotation = 0` 时朝上、引脚在下方） */ POWER = 'Power', /** 地符号（如 GND；`rotation = 0` 时朝下、引脚在上方） */ GROUND = 'Ground', /** 模拟地符号（`rotation = 0` 时朝下、引脚在上方） */ ANALOG_GROUND = 'AnalogGround', /** 保护地符号（`rotation = 0` 时朝下、引脚在上方） */ PROTECT_GROUND = 'ProtectGround', }"
	],
	"ISCH_SourcePrimitiveComponentAddNetFlagOptions": [
		"interface ISCH_SourcePrimitiveComponentAddNetFlagOptions extends ISCH_SourceIdentity { /** 网络符号类型 */ type: ESCH_SourcePrimitiveComponentNetFlagType; /** 网络名称 */ net: string; /** 符号锚点 X 坐标 */ x: number; /** 符号锚点 Y 坐标 */ y: number; /** 旋转角度，缺省为 `0`（电源符号朝上、引脚在下；地符号朝下、引脚在上） */ rotation?: number; /** 是否镜像，缺省为 `false` */ mirror?: boolean; }"
	],
	"ISCH_SourcePrimitiveComponentUpdateOptions": [
		"interface ISCH_SourcePrimitiveComponentUpdateOptions extends ISCH_SourcePrimitiveIdOptions { /** 位号 */ designator?: string; /** 锚点 X 坐标 */ x?: number; /** 锚点 Y 坐标 */ y?: number; /** 旋转角度 */ rotation?: number; /** 是否镜像 */ mirror?: boolean; /** 业务属性键值表，按键增量覆盖 */ properties?: { [key: string]: string }; }"
	],
	"ISCH_SourcePrimitiveComponentUpdateAttributeOptions": [
		"interface ISCH_SourcePrimitiveComponentUpdateAttributeOptions extends ISCH_SourcePrimitiveIdOptions { /** 属性键，如 `Designator` / `Value` / `Name` */ key: string; /** 属性值是否显示 */ valueVisible?: boolean; /** 属性键名是否显示 */ keyVisible?: boolean; /** 属性自身 X 坐标 */ x?: number; /** 属性自身 Y 坐标 */ y?: number; /** 属性自身旋转角度 */ rotation?: number; }"
	],
	"ISCH_SourcePrimitiveComponentUpdateAttributeResult": [
		"interface ISCH_SourcePrimitiveComponentUpdateAttributeResult extends ISCH_SourcePrimitiveResult { /** 属性键 */ key: string; }"
	],
	"ISCH_SourcePrimitiveComponentReplaceOptions": [
		"interface ISCH_SourcePrimitiveComponentReplaceOptions extends ISCH_SourcePrimitiveIdOptions { /** 目标器件所属库 UUID */ libraryUuid: string; /** 目标器件名称，在库内唯一 */ name: string; }"
	],
	"ISCH_SourcePrimitiveComponentRemoveOptions": [
		"interface ISCH_SourcePrimitiveComponentRemoveOptions extends ISCH_SourcePrimitiveIdOptions { /** 是否连带删除走线，缺省为 `false` 即保留走线 */ withWires?: boolean; }"
	],
	"ISCH_SourcePrimitiveComponentRemoveResult": [
		"interface ISCH_SourcePrimitiveComponentRemoveResult extends ISCH_SourcePrimitiveResult { /** 连带删除的走线数量 */ removedWires: number; }"
	],
	"ISCH_SourcePrimitiveComponentGetOptions": [
		"interface ISCH_SourcePrimitiveComponentGetOptions extends ISCH_SourceIdentity { /** 图元 ID */ primitiveId?: string; /** 位号 */ designator?: string; }"
	],
	"ISCH_SourcePrimitiveComponentPinItem": [
		"interface ISCH_SourcePrimitiveComponentPinItem { /** * 引脚 ID * * @remarks 形如 `<器件图元 ID>-<模板引脚 ID>`，属于该器件；可直接用于 {@link SCH_SourcePrimitiveWire.removePinWires} */ pinId: string; /** 引脚号 */ pinNumber: string; /** 引脚名 */ pinName: string; /** 引脚 X 坐标 */ x: number; /** 引脚 Y 坐标 */ y: number; }"
	],
	"ISCH_SourcePrimitiveComponentDetail": [
		"interface ISCH_SourcePrimitiveComponentDetail { /** 图元 ID */ primitiveId: string; /** 位号 */ designator: string; /** 锚点 X 坐标 */ x: number; /** 锚点 Y 坐标 */ y: number; /** 旋转角度 */ rotation: number; /** 是否镜像 */ mirror: boolean; /** 多 Part 器件的部件标识 */ subPartName: string; /** 业务属性键值表 */ properties: { [key: string]: string }; /** 引脚属性列表 */ pins: Array<ISCH_SourcePrimitiveComponentPinItem>; }"
	],
	"ISCH_SourcePrimitivePolygonAddOptions": [
		"interface ISCH_SourcePrimitivePolygonAddOptions extends ISCH_SourceIdentity { /** 多边形顶点坐标组 */ points: Array<Array<number>>; }"
	],
	"ISCH_SourcePrimitiveRectangleAddOptions": [
		"interface ISCH_SourcePrimitiveRectangleAddOptions extends ISCH_SourceIdentity { /** 矩形左下角 X 坐标 */ x: number; /** 矩形左下角 Y 坐标 */ y: number; /** 矩形宽度 */ width: number; /** 矩形高度 */ height: number; /** 旋转角度，缺省为 `0` */ rotation?: number; }"
	],
	"ISCH_SourcePrimitiveTextAddOptions": [
		"interface ISCH_SourcePrimitiveTextAddOptions extends ISCH_SourceIdentity { /** 文本内容 */ text: string; /** 文本锚点 X 坐标 */ x: number; /** 文本锚点 Y 坐标 */ y: number; /** 旋转角度，缺省为 `0` */ rotation?: number; }"
	],
	"ISCH_SourcePrimitiveWireAddOptions": [
		"interface ISCH_SourcePrimitiveWireAddOptions extends ISCH_SourceIdentity { /** * 折线点序列 * * @remarks * 相邻两点必须水平或垂直。三种写法均接受，同一次调用内不得混用： * - 点对 `[[x, y], [x, y], ...]`（整条折线，跨内层成段）； * - 坐标串 `[[x1, y1, x2, y2, ...], ...]`（每组一段独立折线）； * - 最外层扁平 `[x1, y1, x2, y2, ...]`（视作一段折线，等价 `[[x1, y1, ...]]`；**过渡别名**，首次使用内部打印一次告警，后续版本可能移除，新代码请用前两种） * * **端点处理**：引脚或连接点必须作为折线端点 * * 若连接点落在段中部，应先在该点拆段 * * **交叉与连通**：交叉处默认不连通，以允许导线交叉而不相连 */ line: Array<number> | Array<Array<number>>; /** * 网络名称 * * @remarks * 省略则由内部按几何连通性自动判定网络，给出则作为候选网络名 * * 多网络模式下与相连网络的既有名并存，单网络模式下与既有名不同时返回 * {@link ESCH_SourceErrorCode.NET_CONFLICT | NET_CONFLICT} */ net?: string; }"
	],
	"ISCH_SourcePrimitiveWireAddResult": [
		"interface ISCH_SourcePrimitiveWireAddResult extends ISCH_SourcePrimitiveResult { /** 网络名称 */ net: string; }"
	],
	"ISCH_SourcePrimitiveWireRemovePinWiresOptions": [
		"interface ISCH_SourcePrimitiveWireRemovePinWiresOptions extends ISCH_SourcePrimitiveIdOptions { /** * 引脚 ID * * @remarks 形如 `<器件图元 ID>-<模板引脚 ID>`，直接取自 `component.get` 的 `pins[].pinId` */ pinId: string; }"
	],
	"ISCH_SourcePrimitiveWireRemovePinWiresResult": [
		"interface ISCH_SourcePrimitiveWireRemovePinWiresResult { /** 引脚 ID */ pinId: string; /** 删除的走线数量 */ removedWires: number; }"
	],
	"IconProps": [
		"interface IconProps { /** 图标图片地址 */ iconUrl?: string; /** 图标 CSS class 名 */ iconClass?: string; }"
	],
	"ButtonProps": [
		"interface ButtonProps { /** 按钮显示文本 */ text?: string; /** 是否禁用 */ disabled?: boolean; /** 按钮样式类型：default 默认 / primary 主按钮 / danger 危险 / forbidden 禁用态 / text 纯文本 */ type?: 'default' | 'primary' | 'danger' | 'forbidden' | 'text'; /** 按钮图标配置 */ icon?: IconProps; /** 是否为对话框的 Enter 触发按钮（仅 Dialog 内部生效，按 Enter 会触发该按钮点击） */ triggerEnter?: boolean; /** 点击按钮时触发 */ onClick?: () => void; }"
	],
	"ListChildren": [
		"interface ListChildren { /** 列表项标题（必填） */ title: string; /** 列表项唯一标识 */ id?: string; /** 列表项关联值 */ value?: string; /** 是否显示清除按钮 */ clearBtn?: boolean; /** 子列表项，用于多级嵌套 */ children?: ListChildren[]; /** 是否选中 */ selected?: boolean; /** 列表项图标列表 */ icons?: IconProps[]; }"
	],
	"InputProps": [
		"interface InputProps { /** 是否禁用输入 */ disabled?: boolean; /** 是否只读 */ readonly?: boolean; /** 输入框内文字水平对齐（旧世界图片尺寸输入框数字居中用 textAlign: 'center'） */ textAlign?: 'left' | 'center' | 'right'; /** 是否显示清除按钮 */ clearBtn?: boolean; /** 是否显示点击按钮 */ clickBtn?: boolean; /** 下拉列表数据，提供时输入框可下拉选择 */ dropDownList?: ListChildren[]; /** 是否显示搜索按钮 */ searchBtn?: boolean; /** 当前输入值 */ value?: string; /** 占位提示文本 */ placeholder?: string; /** 前缀文本 */ preText?: string; /** 输入框类型（必填） */ type: 'text' | 'telephone' | 'number' | 'password' | 'color' | 'email'; /** 附加到 input 元素的其他属性（键值对字符串） */ otherAttr?: { [key: string]: string }; /** 测试用校验值 */ testVal?: string; /** 点击输入框时触发 */ onClick?: () => void; /** 点击搜索按钮时触发，参数为当前输入值 */ onSearchClick?: (data: string) => void; /** 点击筛选按钮时触发，参数为当前输入值 */ onFilterClick?: (data: string) => void; /** 输入内容变化时触发，参数为最新值 */ onChange?: (data: string) => void; /** 点击添加按钮时触发，参数为当前输入值 */ onAddClick?: (data: string) => void; /** 输入框失焦时触发，参数为当前输入值 */ onBlur?: (data: string) => void; }"
	],
	"TextProps": [
		"interface TextProps { /** 文本内容（必填） */ value: string; /** 字体族 */ fontFamily?: string; /** 水平对齐方式 */ textAlign?: 'left' | 'center' | 'right'; /** 字号（像素） */ fontSize?: number; /** 文本颜色 */ color?: string; }"
	],
	"StyleProps": [
		"interface StyleProps { /** 背景颜色，接受任意 CSS 颜色值 */ backgroundColor?: string; /** CSS background-image（如 url(data:...)棋盘格背景） */ backgroundImage?: string; /** 边框宽度（像素），>0 时生效 */ borderWidth?: number; /** 边框颜色，仅在 borderWidth > 0 时生效 */ borderColor?: string; /** 边框线型，默认 solid（borderWidth>0 时生效） */ borderStyle?: 'solid' | 'dashed' | 'dotted'; /** 是否隐藏（display: none），优先于 invisible */ hide?: boolean; /** 文本颜色，接受任意 CSS 颜色值 */ color?: string; /** 内边距（CSS 简写），如 [上,右,下,左] 或 [上下,左右] 或 [全部] */ padding?: number[]; /** 外边距（CSS 简写），如 [上,右,下,左] 或 [上下,左右] 或 [全部] */ margin?: number[]; /** 宽度（像素）或 '100%' */ width?: number | '100%'; /** 高度（像素）或 '100%' */ height?: number | '100%'; /** 旋转角度（度） */ rotate?: number; /** 鼠标悬停时的光标样式 */ cursor?: 'pointer' | 'default' | 'none' | 'move' | 'text'; /** 是否仅隐藏视觉（visibility: hidden），仍占位 */ invisible?: boolean; /** 覆盖 display 样式 */ display?: string; }"
	],
	"FlexProps": [
		"interface FlexProps extends StyleProps { /** 子节点 */ children?: any; /** 主轴方向：row 水平 / column 垂直（含反向） */ direction?: 'column' | 'column-reverse' | 'row' | 'row-reverse'; /** 主轴对齐方式（水平） */ alignX?: 'start' | 'center' | 'end'; /** 交叉轴对齐方式（垂直） */ alignY?: 'start' | 'center' | 'end' | 'stretch'; /** 子元素间距（像素） */ gap?: number; /** 附加的样式 class 名列表 */ classes?: string[]; /** 点击容器时触发 */ onClick?: () => void; }"
	],
	"FlexItemProps": [
		"interface FlexItemProps extends StyleProps { /** 子节点 */ children?: any; /** 弹性占比（flex 生长因子） */ flexRatio?: number; /** 点击子项时触发 */ onClick?: () => void; }"
	],
	"GridProps": [
		"interface GridProps extends StyleProps { /** 子节点 */ children?: any; /** * 列数（必填）。 * - number：等宽 n 列（repeat(n, 1fr)） * - number[]：数组长度 = 列数，元素 = 各列宽度（像素） * - string[]：数组长度 = 列数，元素 = 各列宽度（CSS 值，如 '1fr' / 'auto'） */ columns: number | (number | string)[]; /** 行间距（像素） */ rowGap?: number; /** 列间距（像素） */ colGap?: number; }"
	],
	"GridItemProps": [
		"interface GridItemProps extends StyleProps { /** 子节点 */ children?: any; /** 跨列数 */ colSpan?: number; /** 跨行数 */ rowSpan?: number; /** 单元格内对齐方式 */ align?: 'start' | 'center' | 'end' | 'stretch'; }"
	],
	"ListProps": [
		"interface ListProps { /** 列表数据（必填） */ list: ListChildren[]; /** 列表项高度（像素） */ itemHeight?: number; /** 是否显示边框 */ border?: boolean; /** 是否允许展开嵌套子项 */ expandEnable?: boolean; /** 列表最大高度（像素）。提供时列表视口高度取 min(内容高度, 该值)，用于如下拉菜单等父容器无定值高度的场景，使虚拟列表可正常滚动 */ maxHeight?: number; /** 点击列表项时触发，参数为 id 与列表项 */ onItemClick?: (id: string, item: ListChildren) => void; /** 双击列表项时触发，参数为 id */ onItemDblclick?: (id: string) => void; /** 右键点击列表项时触发，参数为 id */ onItemContextmenu?: (id: string) => void; }"
	],
	"CheckBoxProps": [
		"interface CheckBoxProps { /** 是否选中 */ checked?: boolean; /** 是否禁用 */ disabled?: boolean; /** 半选状态（全选/半选三态） */ indeterminate?: boolean; /** 复选框旁显示文本 */ text?: string; /** 复选框名称（表单 name 属性） */ name?: string; /** 是否仅通过点击勾选框本身来改变状态 */ onlyChangeByBox?: boolean; /** 选中状态变化时触发，参数为最新选中值 */ onChange?: (checked: boolean) => void; }"
	],
	"RadioItem": [
		"interface RadioItem { /** 是否禁用该选项 */ disabled?: boolean; /** 选项显示文本（必填） */ text: string; /** 选项值（必填） */ value: string; }"
	],
	"RadioGroupProps": [
		"interface RadioGroupProps { /** 选项列表（必填） */ group: RadioItem[]; /** 当前选中的值 */ selectedValue?: string; /** 是否仅通过点击单选框本身来改变状态 */ onlyChangeByBox?: boolean; /** 是否换行排列 */ lineBreak?: boolean; /** 选项间距（像素） */ gap?: number; /** 选中值变化时触发，参数为选中项的值 */ onChange?: (value: string) => void; }"
	],
	"TextAreaProps": [
		"interface TextAreaProps { /** 是否禁用输入 */ disabled?: boolean; /** 当前文本值 */ value?: string; /** 是否可调整尺寸（x 水平 / y 垂直） */ resizable?: { x?: boolean; y?: boolean }; /** 占位提示文本 */ placeholder?: string; /** 输入框名称（表单 name 属性） */ name?: string; /** 文本变化时触发，参数为最新值 */ onChange?: (value: string) => void; }"
	],
	"SliderProps": [
		"interface SliderProps { /** 当前值（受控） */ value?: number; /** 最小值（默认 0） */ min?: number; /** 最大值（默认 1） */ max?: number; /** 值变化时触发，参数为最新值 */ onChange?: (value: number) => void; }"
	],
	"ModalProps": [
		"interface ModalProps { /** 弹窗内容子节点 */ children?: any; /** 距顶部位置（像素，必填） */ top: number; /** 距左侧位置（像素，必填） */ left: number; /** 宽度（像素，必填） */ width: number; /** 高度（像素）或 'auto'（由内容撑开，此时禁用 resizeY） */ height: number | 'auto'; /** 是否显示遮罩层 */ overlay?: boolean; /** 最大水平拖拽距离（像素） */ maxDragX?: number; /** 最大垂直拖拽距离（像素） */ maxDragY?: number; /** 是否隐藏弹窗 */ hide?: boolean; /** 是否允许水平调整大小 */ resizeX?: boolean; /** 是否允许垂直调整大小 */ resizeY?: boolean; /** 弹窗移动时触发，参数为新位置 */ onMoved?: (top: number, left: number) => void; }"
	],
	"DialogProps": [
		"interface DialogProps { /** 对话框内容子节点 */ children?: any; /** 标题文本（必填） */ title: string; /** 宽度（像素） */ width?: number; /** 高度（像素）或 'auto'（由内容撑开，此时禁用 resizeY） */ height?: number | 'auto'; /** 距左侧位置（像素） */ left?: number; /** 距顶部位置（像素） */ top?: number; /** 是否隐藏对话框 */ hide?: boolean; /** 是否显示遮罩层 */ overlay?: boolean; /** 最大垂直拖拽距离（像素） */ maxDragY?: number; /** 是否以模态方式显示 */ modal?: boolean; /** 是否允许水平调整大小 */ resizeX?: boolean; /** 是否允许垂直调整大小 */ resizeY?: boolean; /** 关闭对话框时触发 */ onClose?: () => void; }"
	],
	"SlotProps": [
		"interface SlotProps { /** 插槽内容子节点 */ children?: any; /** 插槽名称（必填） */ name: string; }"
	],
	"SelectListItem": [
		"interface SelectListItem { /** 选项标题（必填） */ title: string; /** 选项关联值 */ value?: string; /** 是否选中 */ selected?: boolean; /** 子选项，用于多级嵌套 */ children?: SelectListItem[]; }"
	],
	"SelectProps": [
		"interface SelectProps { /** 是否禁用 */ disabled?: boolean; /** 是否只读 */ readonly?: boolean; /** 下拉选项列表 */ dropDownList?: SelectListItem[]; /** 当前选中值 */ value?: string; /** 选中值变化时触发，参数为选中项的值 */ onChange?: (value: string) => void; }"
	],
	"BoardProps": [
		"interface BoardProps { /** 面板内容子节点 */ children?: any; /** 内边距（CSS 简写数组） */ padding?: number[]; /** 背景颜色，接受任意 CSS 颜色值 */ bgColor?: string; /** 标题文本（必填） */ title: string; /** 点击面板时触发 */ onClick?: () => void; }"
	],
	"ImageProps": [
		"interface ImageProps { /** 图片地址（必填） */ src: string; /** 图片标题（alt/text） */ title?: string; /** 点击图片时触发 */ onClick?: () => void; }"
	],
	"ScrollerProps": [
		"interface ScrollerProps { /** 子节点 */ children?: any; /** 总行数（必填） */ itemCount: number; /** 每行高度（像素，必填） */ itemHeight: number; /** 额外缓冲渲染的行数 */ buffer?: number; /** 可见行变化时触发，参数为可见行索引与对应插槽名列表 */ onVisibleRowsChange?: (visibleRows: { index: number; slotName: string }[]) => void; }"
	],
	"ColorPickerProps": [
		"interface ColorPickerProps { /** 当前颜色值（受控），合法形式 `#RGB` / `#RRGGBB`；空串/无 = 无颜色 */ value?: string; /** 是否禁用：不可点击、不弹层、无交互 */ disabled?: boolean; /** 是否只读：不可手输 hex，但可打开色板选色（选色仍触发 onChange） */ readonly?: boolean; /** 颜色值落定时触发：点色块 / √ 确认合法 hex / 清除；预览/关闭/取消不触发。载荷为统一大写的 `#RRGGBB`，清除为 `''` */ onChange?: (color: string) => void; /** 点击「默认」按钮时触发（纯自定义回调，无内置默认色回退），触发后关闭弹层，无参 */ onDefault?: () => void; }"
	],
	"ColumnType": [
		"type ColumnType = 'text' | 'number' | 'select' | 'checkbox' | 'date' | 'boolean';"
	],
	"Align": [
		"type Align = 'left' | 'center' | 'right';"
	],
	"FilterMatchMode": [
		"type FilterMatchMode = 'contains' | 'startsWith' | 'endsWith' | 'exact' | 'regex';"
	],
	"ColumnEditTrigger": [
		"interface ColumnEditTrigger { trigger: 'click' | 'doubleClick'; }"
	],
	"SelectOption": [
		"interface SelectOption { /** 显示文本 */ text: string; /** 选项值 */ value: string | number; /** 选项颜色（如状态色标） */ color?: string; /** 是否禁用该选项 */ disabled?: boolean; }"
	],
	"ValidationRule": [
		"interface ValidationRule { /** 是否必填（空值 = null/undefined/空白字符串） */ required?: boolean; /** 校验失败时的提示文案 */ message?: string; /** 最小值（数字） */ min?: number; /** 最大值（数字） */ max?: number; /** 最小长度（字符串） */ minLength?: number; /** 最大长度（字符串） */ maxLength?: number; /** 正则表达式字符串（匹配失败即校验失败） */ pattern?: string; }"
	],
	"SerializablePrimitive": [
		"type SerializablePrimitive = string | number | boolean | null;"
	],
	"Serializable": [
		"type Serializable = SerializablePrimitive | Serializable[] | { [key: string]: Serializable };"
	],
	"ColumnDef": [
		"interface ColumnDef<T = any> { /** 列 key（对应数据字段名） */ key: keyof T & string; /** 列标题 */ title: string; /** * 列数据类型，默认 'text'。决定默认排序类型（sortType）和筛选匹配模式（filterMatchMode） */ type?: ColumnType; /** 列宽：number = 像素值，string = CSS 值（如 \"50%\"、\"auto\"、\"200px\"） */ width?: number | string; /** 最小列宽（px），默认 50 */ minWidth?: number; /** 对齐方式 */ align?: Align; /** 固定列位置 */ fixed?: 'left' | 'right'; /** 是否隐藏 */ hidden?: boolean; /** 是否可排序 */ sortable?: boolean; /** 排序字段（默认取 key，可指定字段名或字段路径数组） */ sortKey?: string | string[]; /** 排序类型（默认由 type 推断） */ sortType?: 'string' | 'number' | 'date'; /** 是否可筛选 */ filterable?: boolean; /** * 筛选匹配模式，默认由 type 推断：text=contains，其余（number/select/checkbox/date/boolean）=exact */ filterMatchMode?: FilterMatchMode; /** 是否可拖拽调整列宽 */ resizable?: boolean; /** 是否可编辑，默认 false（不传 = 不可编辑） */ editable?: boolean | ColumnEditTrigger; /** 内置下拉渲染：显示选项 text 而非原始值 */ selectList?: SelectOption[]; /** 按字段分组自动合并：相同值的连续行合并为一个 cell */ mergeByField?: keyof T & string; /** 声明式校验规则（纯数据，可序列化） */ rules?: ValidationRule[]; /** 单元格内置插槽名（$ 前缀），从 Main 侧内置目录解析；非 $ 前缀或未命中则回退默认渲染 */ slot?: string; /** 传给插槽组件的纯数据（Serializable，可跨广播） */ slotProps?: Serializable; /** * 单元格文本溢出省略号：true 时单行截断（…）+ hover 显示完整文本 tooltip。 * 默认 false —— 单元格默认换行完整显示，省略号需显式开启。 * * ⚠️ 虚拟滚动约束：本组件虚拟滚动为「固定行高」方案（非动态测量）， * 换行会撑高 `<tr>` 导致可见行定位错位。因此开启 `virtualScroll` 时， * 所有可能超长换行的列必须显式 `ellipsis: true`（或使用 `$truncate` 插槽）保证单行。 */ ellipsis?: boolean; }"
	],
	"ColumnGroupDef": [
		"interface ColumnGroupDef<T = any> { type: 'group'; /** 分组标识（表头渲染用） */ key: string; /** 分组标题 */ title: string; /** 分组对齐（子列未指定时继承） */ align?: Align; /** 分组固定列位置（子列未指定时继承） */ fixed?: 'left' | 'right'; /** 子列 */ children: ColumnDef<T>[]; }"
	],
	"ColumnDefOrGroup": [
		"type ColumnDefOrGroup<T = any> = ColumnDef<T> | ColumnGroupDef<T>;"
	],
	"BorderConfig": [
		"interface BorderConfig { horizontal?: boolean; vertical?: boolean; header?: boolean; }"
	],
	"RowMetaConfig": [
		"interface RowMetaConfig { /** 行背景色 */ bgColor?: string; /** 该行不显示勾选框 */ noCheckbox?: boolean; /** 该行禁用（不可点击选中） */ disabledRow?: boolean; /** 该行勾选框禁用 */ disabledCheckbox?: boolean; }"
	],
	"RichTableRow": [
		"type RichTableRow<T = any> = T & Partial<RowMetaConfig>;"
	],
	"SelectionConfig": [
		"interface SelectionConfig { /** * 选择模式： * - single：单击单选一行 * - multiple：单击 + Ctrl/Shift 多选 * - checkbox：勾选框列（勾选仅通过 checkbox，行点击不改变勾选） */ type: 'single' | 'multiple' | 'checkbox'; /** 受控：外部维护的选中行 key 列表 */ selectedKeys?: string[]; /** 非受控：初始选中行 key 列表 */ defaultSelectedKeys?: string[]; /** 单击行时是否触发选中（type=single 时默认 true） */ selectOnRowClick?: boolean; /** 是否支持 Ctrl 多选，默认 true */ ctrlSelect?: boolean; /** 是否支持 Shift 范围选，默认 true */ shiftSelect?: boolean; /** 是否启用 Ctrl/Shift 范围选择，默认 false（type=multiple 时可开启） */ rangeSelect?: boolean; /** 不可选的行 key 列表 */ disabledSelectKeys?: string[]; /** 禁用勾选框的行 key 列表 */ disabledCheckboxKeys?: string[]; /** 勾选框列宽度，默认 30 */ checkboxColumnWidth?: number; /** 勾选框列对齐，默认 'left' */ align?: Align; /** 选择变更通知（受控模式必传） */ onChange?: (info: { selectedKeys: string[]; selectedRows: RichTableRow[]; detail: { action: 'select' | 'unselect' | 'selectAll' | 'clear'; row?: RichTableRow; triggerFromCheck?: boolean } }) => void; }"
	],
	"SortOrder": [
		"type SortOrder = 'asc' | 'desc';"
	],
	"SortState": [
		"interface SortState { /** 参与排序的列 key */ columnKey: string; /** 排序方向 */ order: SortOrder; }"
	],
	"SortingConfig": [
		"interface SortingConfig { /** 是否支持多列排序，默认 false */ multiple?: boolean; /** 远端排序：true 时仅触发 onChange，不本地排序，默认 false */ remote?: boolean; /** 受控：外部维护的排序状态 */ state?: SortState[]; /** 非受控：初始排序状态 */ defaultState?: SortState[]; /** 排序变更通知 */ onChange?: (state: SortState[]) => void; }"
	],
	"FilteringConfig": [
		"interface FilteringConfig { /** 筛选位置：popover 弹窗 / inline 表头内联行，默认 'popover' */ position?: 'inline' | 'popover'; /** 受控：外部维护的筛选值（key 为 colKey） */ filters?: Record<string, string>; /** 非受控：初始筛选值 */ defaultFilters?: Record<string, string>; /** 输入防抖毫秒数，默认 300 */ debounce?: number; /** 是否区分大小写，默认 false */ caseSensitive?: boolean; /** 筛选输入框占位符，默认 '筛选...' */ placeholder?: string; /** 筛选变更通知 */ onChange?: (filters: Record<string, string>) => void; /** 筛选取消通知 */ onFilterCancel?: () => void; }"
	],
	"InputEditConfig": [
		"interface InputEditConfig { type: 'input'; /** 原生 input 类型，默认 'text' */ inputType?: 'text' | 'number'; placeholder?: string; maxLength?: number; onChange?: (value: string) => void; onConfirm?: (value: string) => void; }"
	],
	"NumberEditConfig": [
		"interface NumberEditConfig { type: 'number'; min?: number; max?: number; /** 步长，默认 1 */ step?: number; /** 小数精度位数 */ precision?: number; placeholder?: string; onChange?: (value: number) => void; onConfirm?: (value: number) => void; }"
	],
	"SelectEditConfig": [
		"interface SelectEditConfig { type: 'select'; /** 下拉选项 */ options: SelectOption[]; /** 是否可搜索过滤 */ searchable?: boolean; /** 是否多选 */ multiple?: boolean; placeholder?: string; disabled?: boolean; onChange?: (value: string | number | Array<string | number>) => void; }"
	],
	"TextareaEditConfig": [
		"interface TextareaEditConfig { type: 'textarea'; /** 行数，默认 3 */ rows?: number; maxLength?: number; placeholder?: string; onChange?: (value: string) => void; onConfirm?: (value: string) => void; }"
	],
	"CheckboxEditConfig": [
		"interface CheckboxEditConfig { type: 'checkbox'; /** 勾选时的值，默认 true */ checkedValue?: any; /** 未勾选时的值，默认 false */ uncheckedValue?: any; disabled?: boolean; onChange?: (checked: boolean) => void; }"
	],
	"ColumnEditConfig": [
		"type ColumnEditConfig = InputEditConfig | NumberEditConfig | SelectEditConfig | TextareaEditConfig | CheckboxEditConfig;"
	],
	"EditingConfig": [
		"interface EditingConfig { /** 进入编辑态的触发方式，默认 'doubleClick' */ trigger?: 'click' | 'doubleClick'; /** 受控：正在编辑的行索引 */ editingRowIndices?: number[]; /** 受控：设置编辑行索引 */ setEditingRowIndex?: (index: number) => void; /** 列级编辑器配置（key 为 colKey，未配置的列按 ColumnType 推断默认编辑器） */ columns?: Record<string, ColumnEditConfig>; /** 编辑值变更通知 */ onChange?: (info: { rowKey: string; colKey: string; value: any }) => void; /** 编辑确认通知 */ onConfirm?: (info: { rowKey: string; colKey: string; value: any }) => void; }"
	],
	"CellContentType": [
		"type CellContentType = 'TEXT' | 'INPUT' | 'TEXTAREA' | 'SELECT' | 'CHECKBOX';"
	],
	"ClipboardCellData": [
		"interface ClipboardCellData { /** 内容类型 */ contentType: CellContentType; /** 子类型（预留） */ subType?: string; /** 原始值 */ value: any; /** 纯文本表示 */ text: string; }"
	],
	"CellCoord": [
		"interface CellCoord { /** 行唯一标识（由 rowKey 提取） */ rowKey: string; /** 列 key（ColumnDef.key） */ colKey: string; }"
	],
	"ClipboardConfig": [
		"interface ClipboardConfig { /** 自定义快捷键 */ shortcuts?: { copy?: string; paste?: string; cut?: string }; /** 复制通知（注意：复制走浏览器原生，此回调仅作通知，不接管复制） */ onCopy?: (data: ClipboardCellData[][]) => void; /** 粘贴通知 */ onPaste?: (data: ClipboardCellData[][], targetCell: CellCoord) => void; }"
	],
	"KeyboardConfig": [
		"interface KeyboardConfig { /** 是否启用 Excel 默认快捷键（↑↓/Home/End/Enter/F2/Ctrl+A/Escape 等），默认 true */ useExcelDefaults?: boolean; }"
	],
	"VirtualScrollConfig": [
		"interface VirtualScrollConfig { /** 预渲染行数（上下各），默认 10 */ overscan?: number; /** 滚动到底部通知 */ onScrollToEnd?: () => void; /** 触发 onScrollToEnd 的距底阈值，默认 200 */ scrollEndThreshold?: number; }"
	],
	"ColumnResizeConfig": [
		"interface ColumnResizeConfig { /** 最小列宽（px），默认 25 */ minWidth?: number; /** 是否持久化列宽到 localStorage，默认 true */ persist?: boolean; /** 持久化存储 key */ storageKey?: string; /** 列宽变更通知 */ onChange?: (info: { colKey: string; width: number }) => void; }"
	],
	"DragSortConfig": [
		"interface DragSortConfig { /** 拖拽手柄形式：独立拖拽列 / 整行拖拽，默认 'drag-column' */ handle?: 'drag-column' | 'row'; /** 是否显示拖拽图标，默认 true */ showDragIcon?: boolean; /** 拖拽排序结束通知 */ onDragEnd?: (info: { fromIndices: number | number[]; toIndex: number; currentIndices: number | number[] }) => void; }"
	],
	"FixedColumnConfig": [
		"interface FixedColumnConfig { /** 左侧固定列数 */ left?: number; /** 右侧固定列数 */ right?: number; }"
	],
	"CustomHeaderConfig": [
		"interface CustomHeaderConfig { /** 全部可选列（含隐藏列） */ availableColumns: ColumnDef[]; /** 当前可见列 key 列表 */ visibleKeys: string[]; /** 可见列变更通知 */ onChange: (visibleKeys: string[]) => void; /** 是否持久化，默认 true */ persist?: boolean; /** 持久化存储 key */ storageKey?: string; }"
	],
	"CellClickInfo": [
		"interface CellClickInfo<T = any> { /** 行数据 */ row: T; /** 行索引 */ rowIndex: number; /** 列 key */ colKey: string; /** 单元格值 */ value: any; }"
	],
	"DataChangeType": [
		"type DataChangeType = 'NORMAL' | 'CHECKED' | 'ASC_SORT' | 'DESC_SORT';"
	],
	"CheckChangeDetail": [
		"interface CheckChangeDetail { /** 变更来源 */ trigger: 'rowsUpdate' | 'checkListUpdate' | 'user'; /** 相关行数据 */ row?: Record<string, any>; }"
	],
	"RichTableProps": [
		"interface RichTableProps<T extends Record<string, any> = Record<string, any>> { /** 列定义 */ columns: ColumnDefOrGroup<T>[]; /** 行数据 */ data: T[]; /** 行唯一标识字段或提取函数，默认 'id' */ rowKey?: keyof T | ((row: T, index: number) => string); /** 容器高度 */ height?: number | string; /** 容器宽度 */ width?: number | string; /** 行高，默认 28 */ rowHeight?: number; /** 表头高度，默认 32 */ headHeight?: number; /** 是否显示表头，默认 true */ showHeader?: boolean; /** 是否固定表头，默认 true */ fixedHeader?: boolean; /** 斑马纹 */ striped?: boolean; /** 边框：true = 全边框，object = 精细控制 */ border?: boolean | BorderConfig; /** 全局文本对齐（列的 align 优先级更高） */ textAlign?: Align; /** 是否显示行号列 */ showRowNumber?: boolean; /** 行悬浮高亮，默认 false */ rowHighlightOnHover?: boolean; /** 行选择 */ selection?: SelectionConfig | true; /** 排序 */ sorting?: SortingConfig | true; /** 筛选 */ filtering?: FilteringConfig | true; /** 单元格编辑 */ editing?: EditingConfig; /** 剪贴板（粘贴/剪切） */ clipboard?: ClipboardConfig | true; /** 键盘导航 */ keyboard?: KeyboardConfig | true; /** * 虚拟滚动（仅固定行高，非动态测量）。 * ⚠️ 约束：开启后每行高度恒等于 rowHeight，单元格换行会撑高行导致定位错位。 * 因此所有可能超长换行的列必须配 `ellipsis: true`（或 `$truncate` 插槽）保持单行。 */ virtualScroll?: VirtualScrollConfig | true; /** 列宽拖拽 */ columnResize?: ColumnResizeConfig | true; /** 拖拽排序 */ dragSort?: DragSortConfig | true; /** 固定列 */ fixedColumns?: FixedColumnConfig; /** 自定义表头（列可见性） */ customHeader?: CustomHeaderConfig; /** 搜索高亮词（对单元格文本大小写不敏感全匹配高亮） */ searchHighlight?: string; /** 行单击 */ onRowClick?: (info: { row: T; index: number }) => void; /** 行双击 */ onRowDoubleClick?: (info: { row: T; index: number }) => void; /** 单元格点击 */ onCellClick?: (info: CellClickInfo<T>) => void; /** 行鼠标进入 */ onRowMouseEnter?: (info: { row: T; index: number }) => void; /** 行鼠标离开 */ onRowMouseLeave?: (info: { row: T; index: number }) => void; /** 行右键菜单 */ onRowContextMenu?: (info: { row: T; index: number }) => void; /** 表头右键菜单 */ onHeaderContextMenu?: (colKey: string) => void; /** 数据变更通知 */ onDataChange?: (info: { data: T[]; changedRow?: T; type?: DataChangeType }) => void; /** 勾选变更通知 */ onCheckChange?: (info: { checkedRows: T[]; checkedKeys: string[]; detail: CheckChangeDetail }) => void; /** 全选/取消全选通知 */ onAllChecked?: (info: { data: T[]; checked: boolean }) => void; /** 排序变更通知 */ onSortChange?: (sort: SortState[]) => void; /** 筛选变更通知 */ onFilterChange?: (filters: Record<string, string>) => void; /** 选择变更通知 */ onSelectionChange?: (info: { selectedKeys: string[]; selectedRows: T[] }) => void; /** 编辑提交通知 */ onEditCommit?: (info: { row: T; colKey: string; value: any; oldValue: any }) => void; /** 编辑状态变更通知 */ onEditStateChange?: (cell: CellCoord | null) => void; /** 拖拽排序结束通知 */ onDragMoveEnd?: (info: { fromIndices: number | number[]; toIndex: number; currentIndices: number | number[] }) => void; /** 列宽变更通知 */ onColSizeChange?: (info: { colKey: string; width: number }) => void; /** 错误回调 */ onError?: (info: { message: string }) => void; /** 空数据提示文本，默认 \"暂无数据\" */ emptyText?: string; /** 加载中状态 */ loading?: boolean; /** 容器类名 */ className?: string; /** 容器样式 */ style?: Record<string, string | number>; /** 表体样式 */ tableBodyStyle?: Record<string, string>; }"
	],
	"ComponentPropsMap": [
		"interface ComponentPropsMap { Button: ButtonProps; Input: InputProps; Text: TextProps; Flex: FlexProps; FlexItem: FlexItemProps; Grid: GridProps; GridItem: GridItemProps; List: ListProps; CheckBox: CheckBoxProps; RadioGroup: RadioGroupProps; TextArea: TextAreaProps; Slider: SliderProps; Modal: ModalProps; Dialog: DialogProps; Slot: SlotProps; Select: SelectProps; Board: BoardProps; Image: ImageProps; Scroller: ScrollerProps; ColorPicker: ColorPickerProps; RichTable: RichTableProps; }"
	],
	"IDesignPortal": [
		"interface IDesignPortal<T extends keyof ComponentPropsMap = keyof ComponentPropsMap> { createComponent(handle: string, type: T, props: ComponentPropsMap[T], eventDispatcher: (ev: any) => void, parent?: string): void; updateComponent(handle: string, type: T, props: ComponentPropsMap[T], eventDispatcher: (ev: any) => void): void; detachComponent(handle: string): void; }"
	],
	"ESYS_ProgressBarAction": [
		"enum ESYS_ProgressBarAction { /** 进度条创建并开始显示 */ START = 'start', /** 进度值更新（递增），可能高频触发 */ UPDATE = 'update', /** 进度到达 100%，任务完成自动关闭 */ COMPLETE = 'complete', /** 用户点击进度条上的关闭按钮 */ CLOSE = 'close', /** 进度条在未完成时被程序主动销毁，例如调用 {@link SYS_LoadingAndProgressBar.destroyProgressBar} */ DESTROY = 'destroy', }"
	],
	"ISYS_ProgressBarEventProps": [
		"interface ISYS_ProgressBarEventProps { /** 进度条 ID */ progressBarId: string; /** 进度条标题，即 {@link SYS_LoadingAndProgressBar.showProgressBar} 的 `title`，未设置时省略该字段 */ title?: string; /** 当前进度，取值 `0-100`；`start` / `update` / `complete` 为聚合后的当前整数进度，`close` / `destroy` 为关闭瞬间的进度 */ progress: number; /** 事件操作，取值见 {@link ESYS_ProgressBarAction} */ action: ESYS_ProgressBarAction; }"
	],
	"ISYS_ExternalApiHelp": [
		"interface ISYS_ExternalApiHelp { /** 接口标题 */ title?: string; /** 详细说明 */ description?: string; /** 入参说明 */ params?: Array<{ name: string; type?: string; description?: string; required?: boolean }>; /** 返回值说明 */ returns?: { type?: string; description?: string }; /** 使用示例 */ example?: string; }"
	],
	"ESYS_ImportProjectImportOption": [
		"enum ESYS_ImportProjectImportOption { /** 导入文档 */ IMPORT_DOCUMENT = 'ImportDocument', /** 提取库文件 */ EXTRACT_LIBRARIES = 'ExtractLibraries', /** 导入文档并提取库 */ IMPORT_DOCUMENT_EXTRACT_LIBRARIES = 'ImportDocumentExtractLibraries', }"
	],
	"ESYS_ImportProjectSchematicObjectStyle": [
		"enum ESYS_ImportProjectSchematicObjectStyle { /** 使用系统主题 */ USE_SYSTEM_THEME = 'system', /** 使用源文件样式 */ USE_SOURCE_FILE_STYLE = 'custom', }"
	],
	"ESYS_ImportProjectViaSolderMaskExpansion": [
		"enum ESYS_ImportProjectViaSolderMaskExpansion { /** 全部盖油 */ ALL_COVER_OIL = 'cover', /** 跟随源设置 */ FOLLOW_ORIGINAL_SETTING = 'custom', }"
	],
	"ESYS_ImportProjectBoardOutlineSource": [
		"enum ESYS_ImportProjectBoardOutlineSource { /** 从 Keepout 层 */ FROM_KEEPOUT_LAYER = 'keepout', /** 从机械层 1 */ FROM_MECHANICAL_LAYER_1 = 'mechanical', }"
	],
	"ESYS_LibraryFileImportMode": [
		"enum ESYS_LibraryFileImportMode { /** 新建库：目标位置原先没有同名库，本次导入新建了一个库 */ CREATE = 'create', /** 覆盖库：目标位置已存在同名库，本次导入覆盖了该库的原有内容 */ OVERWRITE = 'overwrite', }"
	],
	"ILIB_LibraryFileImportResult": [
		"interface ILIB_LibraryFileImportResult { /** 目标库 UUID */ libraryUuid: string; /** 目标库名称 */ libraryName: string; /** 导入方式：本次是新建库还是覆盖已有同名库 */ mode: ESYS_LibraryFileImportMode; /** 新增的器件 */ devices: Array<ILIB_LibraryInfo>; /** 新增的符号 */ symbols: Array<ILIB_LibraryInfo>; /** 新增的封装 */ footprints: Array<ILIB_LibraryInfo>; /** 新增的 3D 模型 */ models3D: Array<ILIB_LibraryInfo>; /** 新增的复用模块 */ cbbs: Array<ILIB_LibraryInfo>; /** 新增的面板库 */ panelLibraries: Array<ILIB_LibraryInfo>; }"
	],
	"ISYS_FileSystemFileList": [
		"interface ISYS_FileSystemFileList { /** 文件名（前后均无斜杠） */ fileName: string; /** 是否为目录 */ isDirectory: boolean; /** 目录子文件 */ subFiles?: Array<ISYS_FileSystemFileList>; /** 相对路径，不包含前面的传入路径和文件名（当没有传入路径时，不存在相对路径），且前后均无斜杠 */ relativePath?: string; /** 完整路径，包含文件名的绝对路径 */ fullPath: string; }"
	],
	"TSYS_ShortcutKeys": [
		"type TSYS_ShortcutKeys = Array<'SHIFT' | 'LEFT_SHIFT' | 'RIGHT_SHIFT' | 'FN' | 'ALT' | 'LEFT_ALT' | 'RIGHT_ALT' | 'CONTROL' | 'LEFT_CONTROL' | 'RIGHT_CONTROL' | 'COMMAND' | 'WIN' | 'OPTION' | 'SUPER' | 'TAB' | 'SPACE' | 'UP' | 'DOWN' | 'LEFT' | 'RIGHT' | 'F1' | 'F2' | 'F3' | 'F4' | 'F5' | 'F6' | 'F7' | 'F8' | 'F9' | 'F10' | 'F11' | 'F12' | 'F13' | 'F14' | 'F15' | 'F16' | 'F17' | 'F18' | 'F19' | 'F20' | '`' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '0' | '-' | '=' | 'Q' | 'W' | 'E' | 'R' | 'T' | 'Y' | 'U' | 'I' | 'O' | 'P' | '[' | ']' | 'A' | 'S' | 'D' | 'F' | 'G' | 'H' | 'J' | 'K' | 'L' | ';' | '\\'' | '\\\\' | 'Z' | 'X' | 'C' | 'V' | 'B' | 'N' | 'M' | ',' | '.' | '/'>;"
	],
	"ISYS_HeaderMenuSub2MenuItem": [
		"interface ISYS_HeaderMenuSub2MenuItem { /** 菜单项 ID，不可重复 */ id: string; /** 菜单项标题 */ title: string; /** 菜单项图标 */ icon?: string; /** 注册方法名称（需要在扩展入口文件导出该方法） */ registerFn?: string; /** * 局部快捷键 * * @remarks ADD since EDA v5.0 */ shortcutKey?: TSYS_ShortcutKeys; }"
	],
	"ISYS_HeaderMenuSub1MenuItem": [
		"interface ISYS_HeaderMenuSub1MenuItem { /** 菜单项 ID，不可重复 */ id: string; /** 菜单项标题 */ title: string; /** 菜单项图标，SVG 数据 */ icon?: string; /** 注册方法名称（需要在扩展入口文件导出该方法） */ registerFn?: string; /** * 局部快捷键 * * @remarks ADD since EDA v5.0 */ shortcutKey?: TSYS_ShortcutKeys; /** 子菜单项 */ menuItems?: Array<ISYS_HeaderMenuSub2MenuItem | null>; }"
	],
	"ISYS_HeaderMenuTopMenuItem": [
		"interface ISYS_HeaderMenuTopMenuItem { /** 菜单项 ID，不可重复 */ id: string; /** 菜单项标题 */ title: string; /** 子菜单项 */ menuItems?: Array<ISYS_HeaderMenuSub1MenuItem | null>; }"
	],
	"ISYS_HeaderMenus": [
		"interface ISYS_HeaderMenus { /** 主页 */ home?: Array<ISYS_HeaderMenuTopMenuItem>; /** 空白页 */ blank?: Array<ISYS_HeaderMenuTopMenuItem>; /** 原理图 */ schematic?: Array<ISYS_HeaderMenuTopMenuItem>; /** * 原理图 * * @deprecated 请使用 `schematic` 替代 */ sch?: Array<ISYS_HeaderMenuTopMenuItem>; /** 符号（包括 CBB 符号） */ symbol?: Array<ISYS_HeaderMenuTopMenuItem>; /** PCB */ pcb?: Array<ISYS_HeaderMenuTopMenuItem>; /** 封装 */ footprint?: Array<ISYS_HeaderMenuTopMenuItem>; /** PCB 预览（包括 2D、3D 预览） */ pcbView?: Array<ISYS_HeaderMenuTopMenuItem>; /** 面板 */ panel?: Array<ISYS_HeaderMenuTopMenuItem>; /** 面板库 */ panelLibrary?: Array<ISYS_HeaderMenuTopMenuItem>; /** 面板预览 */ panelView?: Array<ISYS_HeaderMenuTopMenuItem>; /** 仿真原理图：Ngspice */ simulationSchematicNgspice?: Array<ISYS_HeaderMenuTopMenuItem>; /** * 仿真原理图：Ngspice * * @deprecated 请使用 `simulationSchematicNgspice` 替代 */ simulationSchematicNGspice?: Array<ISYS_HeaderMenuTopMenuItem>; /** 仿真原理图：SimulIDE */ simulationSchematicSimulIDE?: Array<ISYS_HeaderMenuTopMenuItem>; }"
	],
	"ESYS_HeaderMenuEnvironment": [
		"enum ESYS_HeaderMenuEnvironment { /** 主页 */ HOME = 'home', /** 空白页 */ BLANK = 'blank', /** 原理图 */ SCHEMATIC = 'sch', /** 符号（包括 CBB 符号） */ SYMBOL = 'symbol', /** PCB */ PCB = 'pcb', /** 封装 */ FOOTPRINT = 'footprint', /** PCB 预览（包括 2D、3D 预览） */ PCB_VIEW = 'pcbView', /** 面板 */ PANEL = 'panel', /** 面板库 */ PANEL_LIBRARY = 'panelLibrary', /** 面板预览 */ PANEL_VIEW = 'panelView', /** 仿真原理图：Ngspice */ SIMULATION_SCHEMATIC_NGSPICE = 'simulationSchematicNgspice', /** 仿真原理图：SimulIDE */ SIMULATION_SCHEMATIC_SIMULIDE = 'simulationSchematicSimulIDE', }"
	],
	"ISYS_HelpData": [
		"interface ISYS_HelpData { /** JSON Schema 版本 */ $schema?: string; /** 类型定义表：类型名 -> 类型 schema */ $defs?: Record<string, any>; }"
	],
	"ISYS_HelpClassSummary": [
		"interface ISYS_HelpClassSummary { /** 类标题 */ title?: string; /** 类说明 */ remarks?: string; /** 类可见性（`public` / `beta` / `alpha`） */ visibility?: string; /** 类废弃说明 */ deprecated?: string; /** * 方法列表 * * @remarks * 类场景为方法条目 `{ name, comment, visibility }`；external 场景为接口名 `string`（无注释结构） */ methods: Array<string | { name: string; comment?: string; visibility?: string }>; /** 各接口标题（external 场景，键为接口名） */ titles?: Record<string, string | undefined>; }"
	],
	"ISYS_HelpAudienceEntry": [
		"interface ISYS_HelpAudienceEntry { /** 受众 / 场景标识（如 `cli`、`human`、`plugin`） */ role: string; /** 推荐 / 不推荐的补充说明 */ note?: string; }"
	],
	"ISYS_HelpMethodDetail": [
		"interface ISYS_HelpMethodDetail { /** 方法标题 */ title?: string; /** 方法说明 */ remarks?: string; /** 方法可见性（`public` / `beta` / `alpha`） */ visibility?: string; /** 推荐的受众 / 场景（来自 `@recommendedFor`，可多个） */ recommendedFor?: Array<ISYS_HelpAudienceEntry>; /** 不推荐的受众 / 场景（来自 `@notRecommendedFor`，可多个） */ notRecommendedFor?: Array<ISYS_HelpAudienceEntry>; /** 入参列表 */ params?: Array<{ name: string; type?: string; description?: string; required?: boolean; /** 参数废弃说明 */ deprecated?: string; }>; /** 返回值 */ returns?: { type?: string; description?: string }; /** 方法废弃说明 */ deprecated?: string; /** 方法是否异步（返回 Promise，调用时需 `await`） */ isAsync?: boolean; /** 使用示例 */ example?: string; }"
	],
	"TSYS_LanguageKeyValuePairs": [
		"type TSYS_LanguageKeyValuePairs = Record<string, string>;"
	],
	"ISYS_MultilingualLanguagesData": [
		"interface ISYS_MultilingualLanguagesData { [language: string]: TSYS_LanguageKeyValuePairs; }"
	],
	"ESYS_PanelPosition": [
		"enum ESYS_PanelPosition { /** 左侧面板 */ LEFT = 'left', /** 右侧面板 */ RIGHT = 'right', /** 底部面板 */ BOTTOM = 'bottom', }"
	],
	"ESYS_PanelTab": [
		"enum ESYS_PanelTab { /** 工程 */ PROJECT_LIST = 'project_list', /** 工程设计 */ PROJECT_DESIGN = 'projectDesign', /** 库设计 */ LIB_DESIGN = 'libDesign', /** 常用库 */ BASIC_LIBRARY = 'basicLibrary', /** 器件标准化 */ DEVICE_STANDARDIZATION = 'device-standardization', /** 原理图：属性 */ SCH_ATTR = 'sch-attr', /** 原理图：过滤 */ SCH_FILTER = 'sch-filter', /** 工程：属性 */ PROJECT_ATTR = 'project-attr', /** 面板：图层 */ PANEL_LAYER = 'panel-layer', /** 面板：属性 */ PANEL_ATTR = 'panel-attr', /** 面板：过滤 */ PANEL_FILTER = 'panel-filter', /** PCB：图层 */ PCB_LAYER = 'pcb-layer', /** PCB：属性 */ PCB_ATTR = 'pcb-attr', /** PCB：测量对象属性 */ PCB_SKETCHER_ATTR = 'pcb-sketcher-attr', /** PCB：过滤 */ PCB_FILTER = 'pcb-filter', /** PCB 2D 预览：属性 */ PCB_2D_PREVIEW_ATTR = 'pcb2d-attr', /** PCB 3D 预览：图层 */ PCB_3D_PREVIEW_LAYER = 'pcb3d-layer', /** PCB 3D 预览：属性 */ PCB_3D_PREVIEW_ATTR = 'pcb3d-attr', /** 面板 3D 预览：图层 */ PANEL_3D_PREVIEW_LAYER = 'panel3d-layer', /** 面板 3D 预览：属性 */ PANEL_3D_PREVIEW_ATTR = 'panel3d-attr', /** 批注 */ ANNOTATION = 'annotation', /** 库 */ LIBRARY = 'library', /** 日志 */ LOG = 'log', /** PCB：DRC */ PCB_DRC = 'drcResult', /** 原理图：DRC */ SCHEMATIC_DRC = 'schDrcResult', /** 查找结果 */ FIND = 'findResult', }"
	],
	"ESYS_LogType": [
		"enum ESYS_LogType { /** 信息 */ INFO = 'info', /** 警告 */ WARNING = 'warn', /** 错误 */ ERROR = 'error', /** 致命错误 */ FATAL_ERROR = 'fatalError', /** * 查找 * * @internal */ FIND = 'find', /** * 替换 * * @internal */ REPLACE = 'replace', /** * 打开工程 * * @internal */ OPEN_PROJECT = 'openProject', }"
	],
	"ISYS_LogLine": [
		"interface ISYS_LogLine { /** 时间戳 */ timestamp: number; /** 日志类型 */ type: ESYS_LogType; /** 日志内容 */ message: string; }"
	],
	"ISYS_MathPoint": [
		"interface ISYS_MathPoint { /** X 坐标 */ x: number; /** Y 坐标 */ y: number; }"
	],
	"ISYS_MathPolygonWithHoles": [
		"interface ISYS_MathPolygonWithHoles { /** 外环 */ outer: Array<ISYS_MathPoint>; /** 孔洞（内环）数组 */ holes: Array<Array<ISYS_MathPoint>>; }"
	],
	"TSYS_MathPolygonGroup": [
		"type TSYS_MathPolygonGroup = Array<ISYS_MathPolygonWithHoles>;"
	],
	"TSYS_MathPolygonInput": [
		"type TSYS_MathPolygonInput = Array<ISYS_MathPoint> | TPCB_PolygonSourceArray | IPCB_Polygon | IPCB_ComplexPolygon | TSYS_MathPolygonGroup;"
	],
	"ISYS_MathBBox": [
		"interface ISYS_MathBBox { /** 最小 X 坐标 */ minX: number; /** 最小 Y 坐标 */ minY: number; /** 最大 X 坐标 */ maxX: number; /** 最大 Y 坐标 */ maxY: number; }"
	],
	"ESYS_ToastMessageType": [
		"enum ESYS_ToastMessageType { /** 错误 */ ERROR = 'error', /** 警告 */ WARNING = 'warn', /** 信息 */ INFO = 'info', /** 成功 */ SUCCESS = 'success', /** 问询 */ ASK = 'question', }"
	],
	"ESYS_BottomPanelTab": [
		"enum ESYS_BottomPanelTab { /** 库 */ LIBRARY = 'library', /** 日志 */ LOG = 'log', /** PCB：DRC */ PCB_DRC = 'drcResult', /** 原理图：DRC */ SCHEMATIC_DRC = 'schDrcResult', /** 查找结果 */ FIND = 'findResult', }"
	],
	"ISYS_MessageBusTask": [
		"interface ISYS_MessageBusTask { /** 调用以取消任务 */ cancel: () => void; /** * 检查运行状态 * * @returns 是否正在监听 */ running: () => boolean; /** * 任务处理 * * @param message - 接收到的数据 */ execute: (message: any) => Promise<void>; }"
	],
	"ESYS_LeftPanelTab": [
		"enum ESYS_LeftPanelTab { /** 工程 */ PROJECT_LIST = 'project_list', /** 工程设计 */ PROJECT_DESIGN = 'projectDesign', /** 库设计 */ LIB_DESIGN = 'libDesign', /** 常用库 */ BASIC_LIBRARY = 'basicLibrary', /** 器件标准化 */ DEVICE_STANDARDIZATION = 'device-standardization', }"
	],
	"ESYS_RightPanelTab": [
		"enum ESYS_RightPanelTab { /** 原理图：属性 */ SCH_ATTR = 'sch-attr', /** 原理图：过滤 */ SCH_FILTER = 'sch-filter', /** 工程：属性 */ PROJECT_ATTR = 'project-attr', /** 面板：图层 */ PANEL_LAYER = 'panel-layer', /** 面板：属性 */ PANEL_ATTR = 'panel-attr', /** 面板：过滤 */ PANEL_FILTER = 'panel-filter', /** PCB：图层 */ PCB_LAYER = 'pcb-layer', /** PCB：属性 */ PCB_ATTR = 'pcb-attr', /** PCB：测量对象属性 */ PCB_SKETCHER_ATTR = 'pcb-sketcher-attr', /** PCB：过滤 */ PCB_FILTER = 'pcb-filter', /** PCB 2D 预览：属性 */ PCB_2D_PREVIEW_ATTR = 'pcb2d-attr', /** PCB 3D 预览：图层 */ PCB_3D_PREVIEW_LAYER = 'pcb3d-layer', /** PCB 3D 预览：属性 */ PCB_3D_PREVIEW_ATTR = 'pcb3d-attr', /** 面板 3D 预览：图层 */ PANEL_3D_PREVIEW_LAYER = 'panel3d-layer', /** 面板 3D 预览：属性 */ PANEL_3D_PREVIEW_ATTR = 'panel3d-attr', /** 批注 */ ANNOTATION = 'annotation', }"
	],
	"ESYS_RightClickMenuTarget": [
		"enum ESYS_RightClickMenuTarget { /** 底部菜单 - 器件列表项目右击 */ BOTTOM_PANEL_DEVICE_LIST_ITEM = 'bottomPanelDeviceListItem', /** 底部菜单 - 符号列表项目右击 */ BOTTOM_PANEL_SYMBOL_LIST_ITEM = 'bottomPanelSymbolListItem', /** 底部菜单 - 封装列表项目右击 */ BOTTOM_PANEL_FOOTPRINT_LIST_ITEM = 'bottomPanelFootprintListItem', /** 底部菜单 - 复用模块列表项目右击 */ BOTTOM_PANEL_CBB_LIST_ITEM = 'bottomPanelCbbListItem', /** 底部菜单 - 3D 模型列表项目右击 */ BOTTOM_PANEL_3D_MODEL_LIST_ITEM = 'bottomPanel3DModelListItem', /** 底部菜单 - 面板库列表项目右击 */ BOTTOM_PANEL_PANEL_LIBRARY_LIST_ITEM = 'bottomPanelPanelLibraryListItem', /** 底部菜单 - 仿真模型列表项目右击 */ BOTTOM_PANEL_SIMULATION_MODEL_LIST_ITEM = 'bottomPanelSimulationModelListItem', /** 左侧工程树 - 工程节点右击（暂未开放：挂接建设中，六方法对该位置返回空/false） */ LEFT_TREE_PROJECT = 'leftTreeProject', /** 左侧工程树 - 文件夹节点右击（暂未开放：挂接建设中，六方法对该位置返回空/false） */ LEFT_TREE_FOLDER = 'leftTreeFolder', /** 左侧工程树 - 空白区域右击（暂未开放：挂接建设中，六方法对该位置返回空/false） */ LEFT_TREE_BLANK = 'leftTreeBlank', }"
	],
	"ESYS_ShortcutKeyEffectiveEditorRange": [
		"enum ESYS_ShortcutKeyEffectiveEditorRange { /** 空白页 */ BLANK = 0, /** 开始页 */ HOME = 1, /** 原理图图页 */ SCHEMATIC_PAGE = 2, /** 符号 */ SYMBOL = 3, /** PCB */ PCB = 4, /** 封装 */ FOOTPRINT = 5, /** 面板 */ PANEL = 6, /** PCB 3D 预览 */ PCB_3D_PREVIEW = 7, /** PCB 2D 预览 */ PCB_2D_PREVIEW = 8, /** 面板 3D 预览 */ PANEL_3D_PREVIEW = 9, /** 面板库 */ PANEL_LIBRARY = 10, /** 装配变量 */ ASSEMBLY_VARIANT = 11, /** 仿真原理图图页：Ngspice */ SIMULATION_SCHEMATIC_PAGE_NGSPICE = 12, /** 仿真原理图图页：SimulIDE */ SIMULATION_SCHEMATIC_PAGE_SIMULIDE = 13, /** 仿真波形分析 */ SIMULATION_WAVEFORM = 14, }"
	],
	"ESYS_ShortcutKeyEffectiveEditorScene": [
		"enum ESYS_ShortcutKeyEffectiveEditorScene { /** 非画布 */ EDITOR = 1, /** 画布选中 */ CANVAS_SELECTED = 2, /** 画布未选中 */ CANVAS_NOT_SELECT = 3, /** 画布绘制 */ DRAWING = 4, /** 画布放置 */ PLACING = 5, /** 局部快捷键 */ LOCAL = 6, }"
	],
	"ISYS_ShortcutKeyData": [
		"interface ISYS_ShortcutKeyData { /** 快捷键 */ shortcutKey: TSYS_ShortcutKeys | null; /** 标题 */ title: string; /** 备注 */ remark: string; /** 快捷键生效页面范围 */ range: Array<ESYS_ShortcutKeyEffectiveEditorRange>; /** 快捷键生效场景范围 */ scene: Array<ESYS_ShortcutKeyEffectiveEditorScene>; }"
	],
	"ISYS_ShortcutKeyDataWithCallFn": [
		"interface ISYS_ShortcutKeyDataWithCallFn extends ISYS_ShortcutKeyData { /** 快捷键方法 */ callFn: () => void | Promise<void>; }"
	],
	"ISYS_ShortcutKeyDataWithUserDefinedShortcutKey": [
		"interface ISYS_ShortcutKeyDataWithUserDefinedShortcutKey extends ISYS_ShortcutKeyData { /** 用户定义快捷键 */ userDefinedShortcutKey?: TSYS_ShortcutKeys | null; }"
	],
	"TSYS_ComparisonErrorCode": [
		"type TSYS_ComparisonErrorCode = 'INVALID_PARAM' | 'SAME_PCB' | 'SAME_SCH' | 'PCB_NOT_FOUND' | 'SCH_NOT_FOUND' | 'COMPARISON_FAILED';"
	],
	"ISYS_ComparisonResponse": [
		"interface ISYS_ComparisonResponse { /** 是否成功 */ success: boolean; /** 对比结果（`success = true` 时存在） */ data?: any; /** 错误（`success = false` 时存在） */ error?: { code: TSYS_ComparisonErrorCode; message: string }; }"
	],
	"ESYS_WindowOpenTarget": [
		"enum ESYS_WindowOpenTarget { /** 新标签页 */ BLANK = '_blank', /** 当前页 */ SELF = '_self', }"
	],
	"ESYS_WindowEventType": [
		"enum ESYS_WindowEventType { /** 失去焦点 */ BLUR = 'blur', /** 获取焦点 */ FOCUS = 'focus', /** 文件拖入浏览器区域 */ DROP = 'drop', }"
	],
	"ISYS_WindowEventListenerRemovableObject": [
		"interface ISYS_WindowEventListenerRemovableObject { type: ESYS_WindowEventType; listener: (ev: any) => any; options?: { capture?: boolean }; }"
	],
	"ESYS_Theme": [
		"enum ESYS_Theme { /** 浅色 */ LIGHT = 'light', /** 深色 */ DARK = 'dark', }"
	],
	"ESYS_StartPageQuickStartItem": [
		"enum ESYS_StartPageQuickStartItem { /** 新建工程 */ NEW_PROJECT = 'New Project', /** 打开工程 */ OPEN_PROJECT = 'Open Project', /** 新建库 */ NEW_LIBRARY = 'New Library', /** 新建元件 */ NEW_COMPONENT = 'New Component', /** 新建符号 */ NEW_SYMBOL = 'New Symbol', /** 新建封装 */ NEW_FOOTPRINT = 'New Footprint', /** 新建 3D 模型 */ NEW_3D_MODEL = 'New 3D Model', /** 新建复用块 */ NEW_REUSE_BLOCK = 'New Reuse Block', /** 迁移标准版工程 */ MIGRATE_STANDARD = 'Migrate Standard', /** 导入专业版工程 */ IMPORT_PROFESSIONAL = 'Import Professional', /** 导入标准版工程 */ IMPORT_STANDARD = 'Import Standard', /** 导入 Altium 工程 */ IMPORT_ALTIUM = 'Import Altium', /** 导入 KiCad 工程 */ IMPORT_KICAD = 'Import KiCad', /** 导入其他格式工程 */ IMPORT_OTHER = 'Import Other', /** 设置 */ SETTING = 'Setting', /** 关于 */ ABOUT = 'About', }"
	],
	"IPCB_DfmRule": [
		"interface IPCB_DfmRule { /** 规则类别 */ category: string; /** 规则类型 */ ruleType: string; /** 规则名称 */ name: string; /** 是否为默认设置 */ isSetDefault: boolean; /** 单位 */ unit?: string; /** 是否显示单位 */ showUnit?: boolean; /** 规则参数键值 */ form: Record<string, number | string | boolean>; }"
	],
	"IPCB_DfmAvailability": [
		"interface IPCB_DfmAvailability { /** 当前环境是否可执行 DFM 检查 */ available: boolean; /** 不可用原因 */ reason?: string; /** 当前构建类型 */ buildType: 'private' | 'online' | 'offline' | 'unknown'; }"
	],
	"IPCB_DfmCheckOptions": [
		"interface IPCB_DfmCheckOptions { /** 参与检查的规则名称数组，不传入则检查全部可用规则 */ rules?: Array<string>; }"
	],
	"IPCB_DfmIssue": [
		"interface IPCB_DfmIssue extends IPCB_ViolationBase { /** 图元 ID */ globalIndex: string; /** 问题子类型 */ subtype: string; }"
	],
	"IPCB_DfmCheckResult": [
		"interface IPCB_DfmCheckResult { /** 问题列表 */ issues: Array<IPCB_DfmIssue>; /** 检查失败的规则数量，大于 `0` 表示结果不完整 */ failedItems: number; /** 检查过程警告，如 `DFM_NOT_CONFIGURED` 表示未配置任何规则 */ warnings: Array<string>; }"
	],
	"ESYS_ApiErrorCode": [
		"enum ESYS_ApiErrorCode { /** 当前版本不支持该接口，或接口尚未实现 */ UNSUPPORTED = 'UNSUPPORTED', /** 参数缺失或非法 */ INVALID_PARAM = 'INVALID_PARAM', /** 当前文档未激活，或文档类型与接口不匹配 */ DOCUMENT_NOT_ACTIVE = 'DOCUMENT_NOT_ACTIVE', /** 文档加载中或未就绪 */ DOCUMENT_NOT_READY = 'DOCUMENT_NOT_READY', /** 目标对象或结果不存在 */ NOT_FOUND = 'NOT_FOUND', /** 状态冲突，与当前已有状态互斥 */ CONFLICT = 'CONFLICT', /** 目标命令组不存在 */ GROUP_NOT_FOUND = 'GROUP_NOT_FOUND', /** 无可撤销的内容 */ NOTHING_TO_UNDO = 'NOTHING_TO_UNDO', /** 无可重做的内容 */ NOTHING_TO_REDO = 'NOTHING_TO_REDO', /** 结果不完整，调用方必须按「未通过」处理 */ INCOMPLETE_RESULT = 'INCOMPLETE_RESULT', /** 未分类的内部异常 */ INTERNAL_ERROR = 'INTERNAL_ERROR', }"
	],
	"ILIB_DeviceAssociationItems": [
		"interface ILIB_DeviceAssociationItems { /** * 关联符号列表 * * @remarks * 至少一项；首个 `isPrimary` 为 `true` 的项（或数组首项）为主符号 * * ADD since EDA v5 */ symbols: Array<ILIB_DeviceSymbolAssociationItem>; /** * 关联封装列表 * * @remarks * 可以为空（器件不绑定封装）；首个 `isPrimary` 为 `true` 的项（或数组首项）为主封装 * * ADD since EDA v5 */ footprints?: Array<ILIB_DeviceFootprintAssociationItem>; }"
	],
	"ISYS_ExternalApiRegistration": [
		"interface ISYS_ExternalApiRegistration { /** 注册该接口的扩展 UUID */ extensionUuid: string; /** 注册顺序，越小越优先（最早注册优先） */ priority: number; /** 实际调用函数 */ callFn: (...args: any[]) => any | Promise<any>; /** Help 元数据（可选） */ help?: ISYS_ExternalApiHelp; }"
	],
	"ISYS_ExtensionExternalApiIndex": [
		"interface ISYS_ExtensionExternalApiIndex { [namespace: string]: { [apiName: string]: Array<ISYS_ExternalApiRegistration> }; }"
	],
	"ISYS_ExtensionRegisteredExternalApis": [
		"interface ISYS_ExtensionRegisteredExternalApis { [extensionUuid: string]: { [namespace: string]: { [apiName: string]: ISYS_ExternalApiRegistration } }; }"
	],
	"ELIB_DeviceJlcLibraryCategory": [
		"enum ELIB_DeviceJlcLibraryCategory { /** 基础库 */ STANDARD = 'standard', /** 扩展库 */ EXTEND = 'extend', }"
	],
	"EPNL_ReferencePoint": [
		"enum EPNL_ReferencePoint { /** 左上角 */ TOP_LEFT = 0, /** 上中 */ TOP_MIDDLE = 1, /** 右上角 */ TOP_RIGHT = 2, /** 左中 */ MIDDLE_LEFT = 3, /** 中心 */ MIDDLE_MIDDLE = 4, /** 右中 */ MIDDLE_RIGHT = 5, /** 左下角（缺省） */ BOTTOM_LEFT = 6, /** 下中 */ BOTTOM_MIDDLE = 7, /** 右下角 */ BOTTOM_RIGHT = 8, }"
	]
} as const;
