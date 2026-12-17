declare namespace Eps {
	type json = any;

	interface PagePagination {
		size: number;
		page: number;
		total: number;
		[key: string]: any;
	}

	interface PageResponse<T> {
		pagination: PagePagination;
		list: T[];
		[key: string]: any;
	}

	interface BaseSysDepartmentPageResponse {
		pagination: PagePagination;
		list: any[];
	}

	interface BaseSysLogPageResponse {
		pagination: PagePagination;
		list: any[];
	}

	interface BaseSysMenuPageResponse {
		pagination: PagePagination;
		list: any[];
	}

	interface BaseSysParamPageResponse {
		pagination: PagePagination;
		list: any[];
	}

	interface BaseSysRolePageResponse {
		pagination: PagePagination;
		list: any[];
	}

	interface BaseSysUserPageResponse {
		pagination: PagePagination;
		list: any[];
	}

	interface DemoDemo_samplePageResponse {
		pagination: PagePagination;
		list: any[];
	}

	interface DictInfoPageResponse {
		pagination: PagePagination;
		list: any[];
	}

	interface DictTypePageResponse {
		pagination: PagePagination;
		list: any[];
	}

	interface PluginInfoPageResponse {
		pagination: PagePagination;
		list: any[];
	}

	interface RecycleDataPageResponse {
		pagination: PagePagination;
		list: any[];
	}

	interface SpaceInfoPageResponse {
		pagination: PagePagination;
		list: any[];
	}

	interface SpaceTypePageResponse {
		pagination: PagePagination;
		list: any[];
	}

	interface TaskInfoPageResponse {
		pagination: PagePagination;
		list: any[];
	}

	interface UserAddressPageResponse {
		pagination: PagePagination;
		list: any[];
	}

	interface UserInfoPageResponse {
		pagination: PagePagination;
		list: any[];
	}

	interface BaseCoding {
		/**
		 * createCode
		 */
		createCode(data?: any): Promise<any>;

		/**
		 * getModuleTree
		 */
		getModuleTree(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: { createCode: string; getModuleTree: string };

		/**
		 * 权限状态
		 */
		_permission: { createCode: boolean; getModuleTree: boolean };

		request: Request;
	}

	interface BaseComm {
		/**
		 * logout
		 */
		logout(data?: any): Promise<any>;

		/**
		 * permmenu
		 */
		permmenu(data?: any): Promise<any>;

		/**
		 * person
		 */
		person(data?: any): Promise<any>;

		/**
		 * personUpdate
		 */
		personUpdate(data?: any): Promise<any>;

		/**
		 * program
		 */
		program(data?: any): Promise<any>;

		/**
		 * upload
		 */
		upload(data?: any): Promise<any>;

		/**
		 * uploadMode
		 */
		uploadMode(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			logout: string;
			permmenu: string;
			person: string;
			personUpdate: string;
			program: string;
			upload: string;
			uploadMode: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			logout: boolean;
			permmenu: boolean;
			person: boolean;
			personUpdate: boolean;
			program: boolean;
			upload: boolean;
			uploadMode: boolean;
		};

		request: Request;
	}

	interface BaseOpen {
		/**
		 * captcha
		 */
		captcha(data?: any): Promise<any>;

		/**
		 * eps
		 */
		eps(data?: any): Promise<any>;

		/**
		 * html
		 */
		html(data?: any): Promise<any>;

		/**
		 * login
		 */
		login(data?: any): Promise<any>;

		/**
		 * refreshToken
		 */
		refreshToken(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			captcha: string;
			eps: string;
			html: string;
			login: string;
			refreshToken: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			captcha: boolean;
			eps: boolean;
			html: boolean;
			login: boolean;
			refreshToken: boolean;
		};

		request: Request;
	}

	interface BaseSysDepartment {
		/**
		 * add
		 */
		add(data?: any): Promise<any>;

		/**
		 * delete
		 */
		delete(data?: any): Promise<any>;

		/**
		 * info
		 */
		info(data?: any): Promise<any>;

		/**
		 * list
		 */
		list(data?: any): Promise<any[]>;

		/**
		 * order
		 */
		order(data?: any): Promise<any>;

		/**
		 * page
		 */
		page(data?: any): Promise<BaseSysDepartmentPageResponse>;

		/**
		 * update
		 */
		update(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			add: string;
			delete: string;
			info: string;
			list: string;
			order: string;
			page: string;
			update: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			add: boolean;
			delete: boolean;
			info: boolean;
			list: boolean;
			order: boolean;
			page: boolean;
			update: boolean;
		};

		request: Request;
	}

	interface BaseSysLog {
		/**
		 * add
		 */
		add(data?: any): Promise<any>;

		/**
		 * clear
		 */
		clear(data?: any): Promise<any>;

		/**
		 * delete
		 */
		delete(data?: any): Promise<any>;

		/**
		 * getKeep
		 */
		getKeep(data?: any): Promise<any>;

		/**
		 * info
		 */
		info(data?: any): Promise<any>;

		/**
		 * list
		 */
		list(data?: any): Promise<any[]>;

		/**
		 * page
		 */
		page(data?: any): Promise<BaseSysLogPageResponse>;

		/**
		 * setKeep
		 */
		setKeep(data?: any): Promise<any>;

		/**
		 * update
		 */
		update(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			add: string;
			clear: string;
			delete: string;
			getKeep: string;
			info: string;
			list: string;
			page: string;
			setKeep: string;
			update: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			add: boolean;
			clear: boolean;
			delete: boolean;
			getKeep: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			setKeep: boolean;
			update: boolean;
		};

		request: Request;
	}

	interface BaseSysMenu {
		/**
		 * add
		 */
		add(data?: any): Promise<any>;

		/**
		 * delete
		 */
		delete(data?: any): Promise<any>;

		/**
		 * info
		 */
		info(data?: any): Promise<any>;

		/**
		 * list
		 */
		list(data?: any): Promise<any[]>;

		/**
		 * page
		 */
		page(data?: any): Promise<BaseSysMenuPageResponse>;

		/**
		 * update
		 */
		update(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			add: string;
			delete: string;
			info: string;
			list: string;
			page: string;
			update: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			add: boolean;
			delete: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			update: boolean;
		};

		request: Request;
	}

	interface BaseSysParam {
		/**
		 * add
		 */
		add(data?: any): Promise<any>;

		/**
		 * delete
		 */
		delete(data?: any): Promise<any>;

		/**
		 * html
		 */
		html(data?: any): Promise<any>;

		/**
		 * info
		 */
		info(data?: any): Promise<any>;

		/**
		 * list
		 */
		list(data?: any): Promise<any[]>;

		/**
		 * page
		 */
		page(data?: any): Promise<BaseSysParamPageResponse>;

		/**
		 * update
		 */
		update(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			add: string;
			delete: string;
			html: string;
			info: string;
			list: string;
			page: string;
			update: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			add: boolean;
			delete: boolean;
			html: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			update: boolean;
		};

		request: Request;
	}

	interface BaseSysRole {
		/**
		 * add
		 */
		add(data?: any): Promise<any>;

		/**
		 * delete
		 */
		delete(data?: any): Promise<any>;

		/**
		 * info
		 */
		info(data?: any): Promise<any>;

		/**
		 * list
		 */
		list(data?: any): Promise<any[]>;

		/**
		 * page
		 */
		page(data?: any): Promise<BaseSysRolePageResponse>;

		/**
		 * update
		 */
		update(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			add: string;
			delete: string;
			info: string;
			list: string;
			page: string;
			update: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			add: boolean;
			delete: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			update: boolean;
		};

		request: Request;
	}

	interface BaseSysUser {
		/**
		 * add
		 */
		add(data?: any): Promise<any>;

		/**
		 * delete
		 */
		delete(data?: any): Promise<any>;

		/**
		 * info
		 */
		info(data?: any): Promise<any>;

		/**
		 * list
		 */
		list(data?: any): Promise<any[]>;

		/**
		 * move
		 */
		move(data?: any): Promise<any>;

		/**
		 * page
		 */
		page(data?: any): Promise<BaseSysUserPageResponse>;

		/**
		 * update
		 */
		update(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			add: string;
			delete: string;
			info: string;
			list: string;
			move: string;
			page: string;
			update: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			add: boolean;
			delete: boolean;
			info: boolean;
			list: boolean;
			move: boolean;
			page: boolean;
			update: boolean;
		};

		request: Request;
	}

	interface DemoDemo_sample {
		/**
		 * add
		 */
		add(data?: any): Promise<any>;

		/**
		 * delete
		 */
		delete(data?: any): Promise<any>;

		/**
		 * info
		 */
		info(data?: any): Promise<any>;

		/**
		 * list
		 */
		list(data?: any): Promise<any[]>;

		/**
		 * page
		 */
		page(data?: any): Promise<DemoDemo_samplePageResponse>;

		/**
		 * update
		 */
		update(data?: any): Promise<any>;

		/**
		 * welcome
		 */
		welcome(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			add: string;
			delete: string;
			info: string;
			list: string;
			page: string;
			update: string;
			welcome: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			add: boolean;
			delete: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			update: boolean;
			welcome: boolean;
		};

		request: Request;
	}

	interface DictInfo {
		/**
		 * add
		 */
		add(data?: any): Promise<any>;

		/**
		 * data
		 */
		data(data?: any): Promise<any>;

		/**
		 * delete
		 */
		delete(data?: any): Promise<any>;

		/**
		 * info
		 */
		info(data?: any): Promise<any>;

		/**
		 * list
		 */
		list(data?: any): Promise<any[]>;

		/**
		 * page
		 */
		page(data?: any): Promise<DictInfoPageResponse>;

		/**
		 * types
		 */
		types(data?: any): Promise<any>;

		/**
		 * update
		 */
		update(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			add: string;
			data: string;
			delete: string;
			info: string;
			list: string;
			page: string;
			types: string;
			update: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			add: boolean;
			data: boolean;
			delete: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			types: boolean;
			update: boolean;
		};

		request: Request;
	}

	interface DictType {
		/**
		 * add
		 */
		add(data?: any): Promise<any>;

		/**
		 * delete
		 */
		delete(data?: any): Promise<any>;

		/**
		 * info
		 */
		info(data?: any): Promise<any>;

		/**
		 * list
		 */
		list(data?: any): Promise<any[]>;

		/**
		 * page
		 */
		page(data?: any): Promise<DictTypePageResponse>;

		/**
		 * update
		 */
		update(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			add: string;
			delete: string;
			info: string;
			list: string;
			page: string;
			update: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			add: boolean;
			delete: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			update: boolean;
		};

		request: Request;
	}

	interface PluginInfo {
		/**
		 * add
		 */
		add(data?: any): Promise<any>;

		/**
		 * delete
		 */
		delete(data?: any): Promise<any>;

		/**
		 * info
		 */
		info(data?: any): Promise<any>;

		/**
		 * install
		 */
		install(data?: any): Promise<any>;

		/**
		 * list
		 */
		list(data?: any): Promise<any[]>;

		/**
		 * page
		 */
		page(data?: any): Promise<PluginInfoPageResponse>;

		/**
		 * update
		 */
		update(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			add: string;
			delete: string;
			info: string;
			install: string;
			list: string;
			page: string;
			update: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			add: boolean;
			delete: boolean;
			info: boolean;
			install: boolean;
			list: boolean;
			page: boolean;
			update: boolean;
		};

		request: Request;
	}

	interface RecycleData {
		/**
		 * add
		 */
		add(data?: any): Promise<any>;

		/**
		 * delete
		 */
		delete(data?: any): Promise<any>;

		/**
		 * info
		 */
		info(data?: any): Promise<any>;

		/**
		 * list
		 */
		list(data?: any): Promise<any[]>;

		/**
		 * page
		 */
		page(data?: any): Promise<RecycleDataPageResponse>;

		/**
		 * restore
		 */
		restore(data?: any): Promise<any>;

		/**
		 * update
		 */
		update(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			add: string;
			delete: string;
			info: string;
			list: string;
			page: string;
			restore: string;
			update: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			add: boolean;
			delete: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			restore: boolean;
			update: boolean;
		};

		request: Request;
	}

	interface SpaceInfo {
		/**
		 * add
		 */
		add(data?: any): Promise<any>;

		/**
		 * delete
		 */
		delete(data?: any): Promise<any>;

		/**
		 * info
		 */
		info(data?: any): Promise<any>;

		/**
		 * list
		 */
		list(data?: any): Promise<any[]>;

		/**
		 * page
		 */
		page(data?: any): Promise<SpaceInfoPageResponse>;

		/**
		 * update
		 */
		update(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			add: string;
			delete: string;
			info: string;
			list: string;
			page: string;
			update: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			add: boolean;
			delete: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			update: boolean;
		};

		request: Request;
	}

	interface SpaceType {
		/**
		 * add
		 */
		add(data?: any): Promise<any>;

		/**
		 * delete
		 */
		delete(data?: any): Promise<any>;

		/**
		 * info
		 */
		info(data?: any): Promise<any>;

		/**
		 * list
		 */
		list(data?: any): Promise<any[]>;

		/**
		 * page
		 */
		page(data?: any): Promise<SpaceTypePageResponse>;

		/**
		 * update
		 */
		update(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			add: string;
			delete: string;
			info: string;
			list: string;
			page: string;
			update: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			add: boolean;
			delete: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			update: boolean;
		};

		request: Request;
	}

	interface TaskInfo {
		/**
		 * add
		 */
		add(data?: any): Promise<any>;

		/**
		 * delete
		 */
		delete(data?: any): Promise<any>;

		/**
		 * info
		 */
		info(data?: any): Promise<any>;

		/**
		 * list
		 */
		list(data?: any): Promise<any[]>;

		/**
		 * log
		 */
		log(data?: any): Promise<any>;

		/**
		 * once
		 */
		once(data?: any): Promise<any>;

		/**
		 * page
		 */
		page(data?: any): Promise<TaskInfoPageResponse>;

		/**
		 * start
		 */
		start(data?: any): Promise<any>;

		/**
		 * stop
		 */
		stop(data?: any): Promise<any>;

		/**
		 * update
		 */
		update(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			add: string;
			delete: string;
			info: string;
			list: string;
			log: string;
			once: string;
			page: string;
			start: string;
			stop: string;
			update: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			add: boolean;
			delete: boolean;
			info: boolean;
			list: boolean;
			log: boolean;
			once: boolean;
			page: boolean;
			start: boolean;
			stop: boolean;
			update: boolean;
		};

		request: Request;
	}

	interface UserAddress {
		/**
		 * add
		 */
		add(data?: any): Promise<any>;

		/**
		 * delete
		 */
		delete(data?: any): Promise<any>;

		/**
		 * info
		 */
		info(data?: any): Promise<any>;

		/**
		 * list
		 */
		list(data?: any): Promise<any[]>;

		/**
		 * page
		 */
		page(data?: any): Promise<UserAddressPageResponse>;

		/**
		 * update
		 */
		update(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			add: string;
			delete: string;
			info: string;
			list: string;
			page: string;
			update: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			add: boolean;
			delete: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			update: boolean;
		};

		request: Request;
	}

	interface UserInfo {
		/**
		 * add
		 */
		add(data?: any): Promise<any>;

		/**
		 * delete
		 */
		delete(data?: any): Promise<any>;

		/**
		 * info
		 */
		info(data?: any): Promise<any>;

		/**
		 * list
		 */
		list(data?: any): Promise<any[]>;

		/**
		 * page
		 */
		page(data?: any): Promise<UserInfoPageResponse>;

		/**
		 * update
		 */
		update(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			add: string;
			delete: string;
			info: string;
			list: string;
			page: string;
			update: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			add: boolean;
			delete: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			update: boolean;
		};

		request: Request;
	}

	interface RequestOptions {
		url: string;
		method?: "OPTIONS" | "GET" | "HEAD" | "POST" | "PUT" | "DELETE" | "TRACE" | "CONNECT";
		data?: any;
		params?: any;
		headers?: any;
		timeout?: number;
		[key: string]: any;
	}

	type Request = (options: RequestOptions) => Promise<any>;

	type DictKey = "brand" | "occupation";

	type Service = {
		request: Request;

		base: {
			coding: BaseCoding;
			comm: BaseComm;
			open: BaseOpen;
			sys: {
				department: BaseSysDepartment;
				log: BaseSysLog;
				menu: BaseSysMenu;
				param: BaseSysParam;
				role: BaseSysRole;
				user: BaseSysUser;
			};
		};
		demo: { demo_sample: DemoDemo_sample };
		dict: { info: DictInfo; type: DictType };
		plugin: { info: PluginInfo };
		recycle: { data: RecycleData };
		space: { info: SpaceInfo; type: SpaceType };
		task: { info: TaskInfo };
		user: { address: UserAddress; info: UserInfo };
	};
}
