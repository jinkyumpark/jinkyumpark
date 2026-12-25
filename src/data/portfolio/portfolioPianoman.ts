import Product from "../../model/Product";
import ProductStatus from "../../model/ProductStatus";
import WebsiteIcon from "../websiteIcon";

import demo from '../../images/demo/pianoman.jpeg'
import icon from '../../images/icons/pianoman.png'

const portfolioPianoman: Product = {
	id: 5,
	status: ProductStatus.PRODUCTION,
	name: {
		korean: '피아노맨',
		english: 'Pianoman',
		url: 'piano-man',
	},
	icon: icon,
	link: [
		{
			link: 'https://apps.apple.com/us/app/pianoman/id6456449788',
			icon: WebsiteIcon.appleAppstore,
			border: false,
		},
	],
	thumbnailImage: demo,
	detailImage: demo,
	description: {
		short: '음악하는 모든 분을 위한, 단 1개의 앱.',
		medium: `내 연습 기록부터, 메트로놈, 녹음까지.<br/>\음악하면서 필요한 여러 기능을 1개의 앱에서 누려 보세요.`,
		long: '내 연습 기록부터, 메트로놈, 녹음까지.<br/>\음악하면서 필요한 여러 기능을 1개의 앱에서 누려 보세요.',
	},
	features: [
		'연습하는 곡과 작곡가를 등록해 관리',
		'타이머로 연습 시간을 재고 연습 횟수를 하나씩 채우기',
		'오늘과 이번 달 연습 시간, 최근 연습 기록 확인',
		'iCloud로 기기 간 동기화',
	],
	demoImages: [],
	technologyUsed: [],
	challenges: [],
	participants: [
		{
			name: '박진겸',
			url: 'https://github.com/jinkyumpark',
			position: 'Developer',
		},
	],

	db: {
		images: [],
		explanations: [],
	},

	explanations: [
		
	]
}

export default portfolioPianoman