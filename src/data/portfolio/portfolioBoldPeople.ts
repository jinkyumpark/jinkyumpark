import Product from "../../model/Product"
import ProductStatus from "../../model/ProductStatus"

import icon from '../../images/icons/boldPeople.png'
import demo from '../../images/demo/boldPoeple.jpeg'

const portfolioBoldPeople: Product = {
	id: 5,
	status: ProductStatus.GIVE_UP,
	name: {
		korean: '대담인',
		english: 'Bold People',
		url: 'bold-people',
	},
	icon: icon,
	link: [],
	thumbnailImage: demo,
	detailImage: demo,
	description: {
		short: '학교 인증 기반 커뮤니티',
		long: '',
	},
	features: [],
	technologyUsed: [],
	challenges: [],
	participants: [
		{
			name: '',
			url: '',
			position: '',
		},
		{
			name: '',
			url: '',
			position: '',
		},
	],
	explanations: [
		
	]
}

export default portfolioBoldPeople